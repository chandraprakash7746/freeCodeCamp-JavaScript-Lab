function maskEmail(email){

    console.log(email);

    const sencitiveInfo = email.slice(1, (email.indexOf('@')-1))

    const estrickReplacedString = '*'.repeat(sencitiveInfo.length)

    

    const maskEmail = email.slice(0,1) + estrickReplacedString + email.slice(email.indexOf('@')-1);

    return maskEmail;

}



const email = "apple.pie@example.com";



console.log(maskEmail(email)); 

