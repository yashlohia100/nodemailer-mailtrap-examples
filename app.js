import express from 'express';
import sendEmail from './utils/email.js';

const app = express();

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
  });
});

app.get('/email', async (req, res) => {
  await sendEmail();

  res.status(200).json({
    status: 'success',
    message: 'Email sent successfully',
  });
});

const port = 8000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}...`);
});
