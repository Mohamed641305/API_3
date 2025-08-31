(async function getApi(){
    var result = await fetch("https://dummyjson.com/products/search?q=phone");
    var mohamed = await result.json();
    var pro = mohamed.products;
        var myText= "";
    for(var i= 0; i<pro.length; i++){
        var cartoona =     ` 
                     <div class="col-md-4 text-center mb-4 ">
                          <img src="${pro[i].images[0]}" class="img-fluid style="height:350px">
                          <h4>${pro[i].title}</h4>
                          <h6>${pro[i].category}</h6>
                          <h6>${pro[i].price}$</h6>
                      </div> 
                      `    
        myText = myText +cartoona;
    }
    document.querySelector(".test").innerHTML = myText;
})();