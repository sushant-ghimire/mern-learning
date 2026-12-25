const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: "sushantghimire098@gmail.com",
    pass: "icchtsqwfipsxjpp",
  },
});

console.log(process.env.mail_user);

const sendEmail = async ({ to, subject, html }) => {
  console.log(to);
  try {
    const result = await transporter.sendMail({
      from: "Sushant ghimire",
      to: to,
      subject: subject,
      html: html,
    });
    console.log(result);
  } catch (error) {
    throw new Error(`Error on sending mail ${error.message}`);
  }
};

module.exports = sendEmail;
