import http from "node:http";
import fs from "node:fs/promises";

const port = 8080;

const server = http.createServer(async (req, res) => {
    switch (req.url) {
        case "/":
            try {
                const data = await fs.readFile("./index.html");
                res.write(data);
            }
            catch (err) {
                console.log(err);
            }
            finally {
                res.end();
            }
            break;
        case "/about":
            try {
                const data = await fs.readFile("./about.html");
                res.write(data);
            }
            catch (err) {
                console.log(err);
            }
            finally {
                res.end();
            }
            break;
        case "/contact-me":
            try {
                const data = await fs.readFile("./contact-me.html");
                res.write(data);
            }
            catch (err) {
                console.log(err);
            }
            finally {
                res.end();
            }
        default:
            res.statusCode = 404;
            try {
                const data = await fs.readFile("./404.html");
                res.write(data);
            }
            catch (err) {
                console.log(err);
            }
            finally {
                res.end();
            }
            break;
    }
});


server.listen(port);