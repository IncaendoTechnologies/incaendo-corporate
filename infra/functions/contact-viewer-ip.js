// Tells the contact API the visitor's address. Overwrites anything the
// visitor sent in this header.
function handler(event) {
  var request = event.request;
  request.headers['x-viewer-ip'] = { value: event.viewer.ip };
  return request;
}
