//    Form Change / Switch
    var form1 = document.getElementById("form1");
    var form2 = document.getElementById("form2");

    document.getElementById("btnForm1").onclick = () => {
        form1.style.display = "block"
        form2.style.display = "none"
    }

    document.getElementById("btnForm2").onclick = () => {
        form1.style.display = "none"
        form2.style.display = "block"
    }

// Image update 
    document.getElementById('AI').addEventListener ("click", function addimage(){
        document.getElementById('outputImage')
        // alert("Please select an image 1st" )     
    })

    function addimage(){
        var input = document.getElementById("CF");
        var output = document.getElementById("outputImage");
        if (!input.files[0]) {
            alert("Please select an image first")
        }
        var file = input.files[0]
        var imageURL = URL.createObjectURL(file)
        output.innerHTML = `<img src ="${imageURL}">`
    }

// live update 
// Name 
    document.getElementById('entername').addEventListener("input", function(){
        document.getElementById('urname').innerHTML = this.value 
    })

    document.getElementById('enterpfn').addEventListener("input", function(){
        document.getElementById('pfan').innerHTML = this.value
    })
// Contact Info
    document.getElementById('mob_num').addEventListener("input", function (){
        document.getElementById('contact').innerHTML = "📞 &nbsp;&nbsp;" + this.value
    })

    document.getElementById('email_id').addEventListener("input", function (){
        document.getElementById('mail').innerHTML = "✉️ &nbsp;&nbsp;" + this.value 
    })
    
    document.getElementById('web_link').addEventListener("input", function (){
        document.getElementById('website').innerHTML = "🌐 &nbsp;&nbsp;" + this.value 
    })
    
    document.getElementById('li_pf').addEventListener("input", function (){
        document.getElementById('li_link').innerHTML = "[in] &nbsp;&nbsp;" + this.value 
    })

    document.getElementById('loc').addEventListener("input", function (){
        document.getElementById('loc2').innerHTML = "📍&nbsp;&nbsp; " + this.value 
    })
// Education
    document.getElementById('deg_y1').addEventListener("input", function (){
        document.getElementById('deg_y').innerHTML = this.value 
    })
    
    document.getElementById('degree').addEventListener("input", function (){
        document.getElementById('degree2').innerHTML = this.value 
    })

    document.getElementById('uni').addEventListener("input", function (){
        document.getElementById('uni2').innerHTML = this.value 
    })
// Languges
    document.getElementById('eng_lang').addEventListener("input", function (){
        document.getElementById('eng_lang2').innerHTML = this.value 
    })

    document.getElementById('urdu_lang').addEventListener("input", function (){
        document.getElementById('urdu_lang2').innerHTML = this.value 
    })
    
    document.getElementById('spanish_lang').addEventListener("input", function (){
        document.getElementById('spanish_lang2').innerHTML = this.value 
    })

    document.getElementById('other_lang').addEventListener("input", function (){
        document.getElementById('other_lang2').innerHTML = this.value 
    })
    
// Second Form
    document.getElementById('para_details').addEventListener("input", function (){
        document.getElementById('para_details2').innerHTML = this.value.replace(/\n/g, "<br>")
    })
    
    // document.getElementById('para_details3').addEventListener("input", function (){
    //     document.getElementById('para_details4').innerHTML = this.value
    // })

    document.getElementById('exp').addEventListener("input", function (){
        document.getElementById('exp2').innerHTML = this.value.replace(/\n/g, "<br>")
    })
// skills
    document.getElementById('skillss').addEventListener("input", function (){
        document.getElementById('skill1').innerHTML = this.value
    })

    document.getElementById('skills2').addEventListener("input", function (){
        document.getElementById('skill2').innerHTML = this.value
    })
    
    document.getElementById('skills3').addEventListener("input", function (){
        document.getElementById('skill3').innerHTML = this.value
    })
    document.getElementById('skills4').addEventListener("input", function (){
        document.getElementById('skill4').innerHTML = this.value
    })
    document.getElementById('skills5').addEventListener("input", function (){
        document.getElementById('skill5').innerHTML = this.value
    })
//Projects
    document.getElementById('projectss').addEventListener("input", function (){
        document.getElementById('project1').innerHTML = this.value
    })

    document.getElementById('projectss2').addEventListener("input", function (){
        document.getElementById('project2').innerHTML = this.value
    })
    
    document.getElementById('projectss3').addEventListener("input", function (){
        document.getElementById('project3').innerHTML = this.value
    })
    
    document.getElementById('projectss4').addEventListener("input", function (){
        document.getElementById('project4').innerHTML = this.value
    })
    
    document.getElementById('projectss5').addEventListener("input", function (){
        document.getElementById('project5').innerHTML = this.value
    })
    
    document.getElementById('projectss6').addEventListener("input", function (){
        document.getElementById('project6').innerHTML = this.value
    })
    
    document.getElementById('projectss7').addEventListener("input", function (){
        document.getElementById('project7').innerHTML = this.value
    })
    
//
    document.getElementById('Interestss').addEventListener("input", function (){
        document.getElementById('Interests1').innerHTML = this.value
    })

    // document.getElementById('').addEventListener("input", function (){
    //     document.getElementById('').innerHTML = this.value
    // })





// Print 
    document.getElementById('prt_btn').addEventListener('click', function() {
        window.print();
    });

// Refresh 
    document.getElementById('refresh_btn').addEventListener('click', function(){
        window.location.reload();
    });
// undo & redo 
    document.getElementById('undo-btn').addEventListener('click', function(){
        alert('undo done                                                                            (but not really, this is just a demo)')
    })
    
    document.getElementById('redo-btn').addEventListener('click', function(){
        alert('redo done                                                                            (but not really, this is just a demo)')
    })
// other details ------------------------ 

const menuBtn = document.querySelector(".button");
const sideMenu = document.getElementById("sideMenu");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeMenu");

// Open menu
menuBtn.addEventListener("click", () => {
  sideMenu.classList.add("active");
  overlay.classList.add("active");
});

// Close menu (X button)
closeBtn.addEventListener("click", () => {
  sideMenu.classList.remove("active");
  overlay.classList.remove("active");
});

// Close menu when clicking outside (overlay)
overlay.addEventListener("click", () => {
  sideMenu.classList.remove("active");
  overlay.classList.remove("active");
});