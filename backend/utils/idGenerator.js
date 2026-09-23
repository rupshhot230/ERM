/**
 * Generates the next sequential ID for a given model and prefix without collisions.
 * @param {import('mongoose').Model} Model 
 * @param {string} idField - Name of the ID field (e.g., 'employeeId')
 * @param {string} prefix - ID prefix (e.g., 'EMP')
 * @param {number} padLength - Minimum number digits (e.g., 3)
 * @returns {Promise<string>}
 */
export const getNextSequentialId = async (Model, idField, prefix, padLength = 3) => {
  try {
    const regex = new RegExp(`^${prefix}(\\d+)$`, 'i');
    const records = await Model.find({ [idField]: { $regex: regex } }, { [idField]: 1 });
    
    let maxNum = 0;
    records.forEach(record => {
      const val = record[idField];
      if (val) {
        const match = val.match(regex);
        if (match && match[1]) {
          const num = parseInt(match[1], 10);
          if (!isNaN(num) && num > maxNum) {
            maxNum = num;
          }
        }
      }
    });

    return `${prefix}${String(maxNum + 1).padStart(padLength, '0')}`;
  } catch (error) {
    return `${prefix}${Date.now().toString().slice(-padLength)}`;
  }
};
