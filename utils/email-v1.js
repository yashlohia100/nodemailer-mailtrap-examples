import { createTransport } from 'nodemailer';

const sendEmail = async () => {
  const transporter = createTransport({
    host: 'sandbox.smtp.mailtrap.io',
    port: '2525',
    auth: {
      user: 'd43...a84',
      pass: '27e...90e',
    },
  });

  await transporter.sendMail({
    from: 'Yash Lohia <hello@yash.io>',
    to: 'harsh@gmail.com',
    subject: 'Welcome to my app',
    text: 'Greetings! How are you?',
  });
};

export default sendEmail;
