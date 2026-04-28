// console.log("js is running");


        function randanpass() {
            let values = "FHROIUOUJFIJ647490jdldkfuudjlkjjh@!#$%&*(&%$$&";
            let password = "";
            
            for (let i = 0; i < 12; i++) {
                let randomNum = Math.floor(Math.random() * values.length);
                password = password + values[randomNum];
            }
            
        
            document.getElementById("password").innerText = password;
        }
