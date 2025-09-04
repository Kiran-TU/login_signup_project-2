$(function(){

    $('.title').css('border','2px dashed');

   $('input[type="text"]').val("Wipro");

   $('p').css('background' , "#F54927")
  

   $('#show').on('click', function(){$('#box').fadeIn('slow');});
   $('#hide').on('click', function(){$('#box').fadeOut('400');});
   $('#fadeto').on('click', function(){$('#box').fadeTo('slow',0.5);});
  

    $('#slidder').on('click', function(){$('#panel').slideToggle('slow');});
});

document.getElementById("submit").addEventListener("click" , function()
{
    // using some test api(Json data)
    fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => {
   
        if(!response.ok)
        {
            throw new Error("Some server error !");
        }
       // console.log(response.json());
        return response.json();
         })
    .then(data => {

       
        document.getElementById("output").innerHTML = `<h3> Post Title:</h3> ${data.username}
                                                       <h3> Post Body :</h3> ${data.email}`;
        

    })
    .catch(error => {document.getElementById("output").innerHTML = "Error: " + error.message;
    
    });
    
});
