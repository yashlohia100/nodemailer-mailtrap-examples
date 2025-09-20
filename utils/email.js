import { readFile } from 'node:fs/promises';
import { createTransport } from 'nodemailer';

const transporter = createTransport({
  host: 'sandbox.smtp.mailtrap.io',
  port: '2525',
  auth: {
    user: 'd43...a84',
    pass: '27e...90e',
  },
});

const sendEmail = async () => {
  const emailHtml = await readFile('./templates/demo.html', 'utf-8');

  const mailOptions = {
    from: 'Yash Lohia <hello@yash.io>',
    to: 'harsh@gmail.com',
    subject: 'Welcome to my app',
    text: 'Greetings! How are you?',
    html: emailHtml,
  };

  await transporter.sendMail(mailOptions);
};

export default sendEmail;
