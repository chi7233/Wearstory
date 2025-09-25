// 示例：用 EmailJS 或其他免费服务发送结果
function sendEmail(email, wardrobe){
  // 这里写调用 EmailJS / SendGrid / MailerSend 的逻辑
  // 例如 EmailJS：
  /*
  emailjs.send('service_id','template_id',{
    to_email: email,
    wardrobe_list: wardrobe.map(i=>i.name).join(", ")
  });
  */
  console.log("邮件已发送占位:", email, wardrobe);
}
