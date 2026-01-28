const http = require("http");
const fs = require("fs");


const server = http.createServer((req, res) => {
  switch (req.url) {
    case "/":
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.write("Hello KGL to a home route");
      res.end();
      break;

    case "/kgl/procurement":
      if (req.method === "GET") {
        res.writeHead(200, { "Content-Type": "application/json" });

        fs.readFile("data.json", (err, data) => {
          if (err) {
            res.write(JSON.stringify({ error: "File not found" }));
          } else {
            res.write(data); 
          }
          res.end(); 
        });
      } else if (req.method === "POST") {
        let body = "";

        req.on("data", (chunk) => {
          body += chunk.toString();
        });

        req.on("end", () => {
          const bodyData = JSON.parse(body);

          fs.readFile("data.json", (err, data) => {
            let existingData = [];

            if (!err && data.length > 0) {
              existingData = JSON.parse(data);
            }
            const stringifyData = JSON.stringify(existingData)

            existingData.push(bodyData);
            fs.writeFile(
              "data.json",
              stringifyData,
              (err) => {
                if (err) {
                  console.log(err);
                } else {
                  res.writeHead(200, { "Content-Type": "application/json" });
                  res.end(
                    JSON.stringify({
                      message: "Data added successfully",
                      data: bodyData,
                    }),
                  );
                }
              },
            );
          });
        });
      } else {
        res.write("Not connected");
        res.end();
      }
      break;

    default:
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.write("Route not found");
      res.end();
  }
});

server.listen(3000, () => {
  console.log("the server is running on port 3000");
});
