import express, { Request, Response } from 'express';
const app = express();
app.post('/login', express.urlencoded(), (req: Request, res: Response) => {
  const user = String(req.body.user).replace(/[\r\n]/g, '');
  console.log(`login user=${user}`);
  res.end();
});
export default app;
