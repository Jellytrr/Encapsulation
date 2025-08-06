class Message {
  send() {
    console.log('mengirim pesan umum');
  }
}

class Email extends Message {
  send() {
    console.log('mengirim email ke pengguna');
  }
}

class SMS extends Message {
  send() {
    console.log('mengirim SMS ke nomor penerima');
  }
}

let pesan = new Message();
let email = new Email();
let sms = new SMS();

pesan.send(); // mengirim pesan umum
email.send(); // mengirim email ke pengguna
sms.send();   // mengirim