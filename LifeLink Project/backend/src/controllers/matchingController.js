const db = require('../database');

// Helper function to calculate age from date of birth
function calculateAge(dob) {
  if (!dob) return null;
  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

// Helper function to format donor with age
function formatDonor(donor) {
  return {
    ...donor,
    _id: donor.id,
    age: calculateAge(donor.dob),
  };
}

// Blood group compatibility mapping
const bloodCompatibility = {
  'A+': ['A+', 'A-', 'O+', 'O-'],
  'A-': ['A-', 'O-'],
  'B+': ['B+', 'B-', 'O+', 'O-'],
  'B-': ['B-', 'O-'],
  'AB+': ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  'AB-': ['A-', 'B-', 'AB-', 'O-'],
  'O+': ['O+', 'O-'],
  'O-': ['O-'],
};

// Get matching donors and receivers
const getMatchingPairs = async (req, res) => {
  try {
    const receivers = await db.allAsync("SELECT * FROM receivers WHERE status IN ('Pending', 'Matched')");
    const allDonors = await db.allAsync('SELECT * FROM donors');
    
    const matches = [];
    
    for (const receiver of receivers) {
      const compatibleBloodGroups = bloodCompatibility[receiver.bloodGroup] || [];
      const matchingDonors = allDonors.filter(donor => {
        // Check blood group compatibility
        if (!compatibleBloodGroups.includes(donor.bloodGroup)) return false;
        
        // Check if donor is in same city or state (prefer same city)
        const sameCity = donor.city.toLowerCase() === receiver.city.toLowerCase();
        const sameState = donor.state.toLowerCase() === receiver.state.toLowerCase();
        
        // Check if donor can donate (age >= 18, last donation was at least 3 months ago)
        const age = calculateAge(donor.dob) || 0;
        if (age < 18 || age > 65) return false;
        
        if (donor.lastDonated) {
          const lastDonatedDate = new Date(donor.lastDonated);
          const threeMonthsAgo = new Date();
          threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
          if (lastDonatedDate > threeMonthsAgo) return false;
        }
        
        return sameCity || sameState;
      });
      
      if (matchingDonors.length > 0) {
        matches.push({
          receiver: { ...receiver, _id: receiver.id },
          donors: matchingDonors.map(d => {
            const formatted = formatDonor(d);
            return {
              ...formatted,
              matchScore: d.city.toLowerCase() === receiver.city.toLowerCase() ? 100 : 50,
            };
          }).sort((a, b) => b.matchScore - a.matchScore),
        });
      }
    }
    
    res.json(matches);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get remaining (non-matching) entries
const getRemainingEntries = async (req, res) => {
  try {
    const receivers = await db.allAsync("SELECT * FROM receivers WHERE status IN ('Pending', 'Matched')");
    const allDonors = await db.allAsync('SELECT * FROM donors');
    
    const compatibleBloodGroupsMap = {};
    receivers.forEach(r => {
      compatibleBloodGroupsMap[r.id] = bloodCompatibility[r.bloodGroup] || [];
    });
    
    const matchingDonorIds = new Set();
    receivers.forEach(receiver => {
      const compatibleBloodGroups = compatibleBloodGroupsMap[receiver.id];
      allDonors.forEach(donor => {
        if (compatibleBloodGroups.includes(donor.bloodGroup)) {
          const sameCity = donor.city.toLowerCase() === receiver.city.toLowerCase();
          const sameState = donor.state.toLowerCase() === receiver.state.toLowerCase();
          const age = calculateAge(donor.dob) || 0;
          
          if ((sameCity || sameState) && age >= 18 && age <= 65) {
            if (donor.lastDonated) {
              const lastDonatedDate = new Date(donor.lastDonated);
              const threeMonthsAgo = new Date();
              threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
              if (lastDonatedDate <= threeMonthsAgo) {
                matchingDonorIds.add(donor.id);
              }
            } else {
              matchingDonorIds.add(donor.id);
            }
          }
        }
      });
    });
    
    const remainingDonors = allDonors
      .filter(d => !matchingDonorIds.has(d.id))
      .map(formatDonor);
    
    const remainingReceivers = receivers.filter(r => {
      const compatibleBloodGroups = compatibleBloodGroupsMap[r.id];
      return !allDonors.some(d => {
        if (!compatibleBloodGroups.includes(d.bloodGroup)) return false;
        const sameCity = d.city.toLowerCase() === r.city.toLowerCase();
        const sameState = d.state.toLowerCase() === r.state.toLowerCase();
        const age = calculateAge(d.dob) || 0;
        if ((sameCity || sameState) && age >= 18 && age <= 65) {
          if (d.lastDonated) {
            const lastDonatedDate = new Date(d.lastDonated);
            const threeMonthsAgo = new Date();
            threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
            return lastDonatedDate <= threeMonthsAgo;
          }
          return true;
        }
        return false;
      });
    }).map(r => ({ ...r, _id: r.id }));
    
    res.json({
      donors: remainingDonors,
      receivers: remainingReceivers,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getMatchingPairs,
  getRemainingEntries,
};
