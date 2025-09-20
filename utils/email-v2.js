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

  const mailOptions = {
    from: 'Yash Lohia <hello@yash.io>',
    to: 'harsh@gmail.com',
    subject: 'Welcome to my app',
    text: 'Greetings! How are you?',
    html: '<h1>Welcome!</h1><p>Greetings! How are you?</p>',
  };

  await transporter.sendMail(mailOptions);
};

export default sendEmail;
