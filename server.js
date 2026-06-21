const http = require("http");
const { v4: uuidv4 } = require("uuid");
const todos = [];
const errHandler = require("./errHandler");

const requestListener = (req, res) => {
  const headers = {
    "Access-Control-Allow-Headers":
      "Content-Type, Authorization, Content-Length, X-Requested-With",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "PATCH, POST, GET,OPTIONS,DELETE",
    "Content-Type": "application/json",
  };

  let body = "";
  req.setEncoding("utf8");

  req.on("data", (chunk) => {
    body += chunk;
  });

  if (req.url == "/" && req.method == "GET") {
    res.writeHead(200, headers);
    res.write("index");
    res.end();
  } else if (req.url == "/todos" && req.method == "GET") {
    res.writeHead(200, headers);
    res.write(
      JSON.stringify({
        status: "success",
        data: todos,
      }),
    );
    res.end();
  } else if (req.url == "/todos" && req.method == "POST") {
    req.on("end", () => {
      try {
        const { title } = JSON.parse(body);
        if (title !== undefined && title !== "") {
          const todo = {
            title: title,
            id: uuidv4(),
          };
          todos.push(todo);

          res.writeHead(200, headers);
          res.write(
            JSON.stringify({
              status: "success",
              data: todos,
            }),
          );
          res.end();
        } else {
          res.statusCode = 400;
          res.statusMsg = "欄位未填寫正確";
          errHandler(res);
        }
      } catch (er) {
        res.statusCode = 400;
        res.statusMsg = "欄位未填寫正確";
        errHandler(res);
      }
    });
  } else if (req.url.startsWith("/todos/") && req.method == "DELETE") {
    try {
      const id = req.url.split("/").pop();
      const index = todos.findIndex((element) => element.id == id);

      if (id !== undefined && id && index >= 0) {
        todos.splice(index, 1);
        res.writeHead(200, headers);
        res.write(
          JSON.stringify({
            status: "success",
            data: todos,
          }),
        );
        res.end();
      } else {
        res.statusCode = 400;
        res.statusMsg = "找不到可刪除的項目";
        errHandler(res);
      }
    } catch (error) {
      res.statusCode = 400;
      res.statusMsg = "未知的錯誤";
      errHandler(res);
    }
  } else if (req.url == "/todos" && req.method == "DELETE") {
    try {
      todos.length = 0;
      res.writeHead(200, headers);
      res.write(
        JSON.stringify({
          status: "success",
          data: todos,
        }),
      );
      res.end();
    } catch (error) {
      res.statusCode = 400;
      res.statusMsg = "未知的錯誤";
      errHandler(res);
    }
  } else if (req.url.startsWith("/todos/") && req.method == "PATCH") {
    req.on("end", () => {
      try {
        const { title } = JSON.parse(body);
        const id = req.url.split("/").pop();
        const index = todos.findIndex((element) => element.id == id);

        if (
          id !== undefined &&
          id &&
          index >= 0 &&
          title !== undefined &&
          title !== ""
        ) {
          todos[index].title = title;
          res.writeHead(200, headers);
          res.write(
            JSON.stringify({
              status: "success",
              data: todos,
            }),
          );
          res.end();
        } else {
          res.statusCode = 400;
          res.statusMsg = "標題不可為空或找不到可編輯的項目";
          errHandler(res);
        }
      } catch (error) {
        res.statusCode = 400;
        res.statusMsg = "未知的錯誤";
        errHandler(res);
      }
    });
  } else if (req.method == "OPTIONS") {
    res.writeHead(200, headers);
    res.end();
  } else {
    res.writeHead(404, headers);
    res.write(`${req.url} not found`);
    res.end();
  }
};

const server = http.createServer(requestListener);
server.listen(3006);
