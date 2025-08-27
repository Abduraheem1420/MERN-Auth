import nodemailer from "nodemailer";


const Transporter = nodemailer.createTransport({
    host : "smtp-relay.brevo.com",
    port : 587,
    auth : {
        user : process.env.SMTP_USER,
        pass : process.env.SMTP_PASSWORD,
    }
});

export default Transporter