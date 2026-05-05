

function getPriorityScore(notification) {
 
  const type = notification.type || notification.Type;
  const timestamp = notification.timestamp || notification.Timestamp;

  const weights = {
    Placement: 3,
    Result: 2,
    Event: 1
  };

  const typeWeight = weights[type] || 0;


  const timeScore = new Date(timestamp.replace(" ", "T")).getTime();

  return typeWeight * 1e12 + timeScore;
}

function getTopNotifications(notifications, n = 10) {
  return notifications
    .slice() 
    .sort((a, b) => getPriorityScore(b) - getPriorityScore(a))
    .slice(0, n);
}

module.exports = getTopNotifications;