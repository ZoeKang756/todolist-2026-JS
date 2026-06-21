function errHandler(res) {
  const headers = {
    "Access-Control-Allow-Headers":
      "Content-Type, Authorization, Content-Length, X-Requested-With",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "PATCH, POST, GET,OPTIONS,DELETE",
    "Content-Type": "application/json",
  };

  res.writeHead(res.statusCode, headers);
  res.write(
    JSON.stringify({
      status: "false",
      message: res.statusMsg,
    }),
  );
  res.end();
}
module.exports = errHandler;
