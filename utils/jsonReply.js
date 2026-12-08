// Helper functions for sending JSON payloads or standard missing messages.
function sendCollection(res, items, emptyMessage) {
  if (Array.isArray(items) && items.length > 0) {
    res.json(items);
  } else {
    res.json({ message: emptyMessage });
  }
}

function sendRecord(res, item, missingMessage) {
  if (item) {
    res.json(item);
  } else {
    res.json({ message: missingMessage });
  }
}

module.exports = {
  sendCollection,
  sendRecord
};