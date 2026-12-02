function getMonthName(month) {
  const months = [
    "Invalid Month",
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  if (Number.isInteger(month) && month >= 1 && month <= 12) {
    return months[month];
  }

  return months[0];
}

module.exports = getMonthName;
module.exports.getMonthName = getMonthName;