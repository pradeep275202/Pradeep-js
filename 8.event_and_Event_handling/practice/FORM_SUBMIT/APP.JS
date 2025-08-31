let a  = document.querySelector("form")
a.addEventListener("submit",function(data){
          data.preventDefault();
          data.foreach(function(key){
                    console.log(key)

          })
})
