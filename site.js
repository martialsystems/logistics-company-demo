(function(){
  var btn=document.querySelector("[data-menu]");
  var drawer=document.getElementById("drawer");
  if(btn&&drawer){
    function setOpen(open){
      document.body.classList.toggle("nav-open",open);
      btn.setAttribute("aria-expanded",open?"true":"false");
      drawer.hidden=!open;
      if(open){
        var first=drawer.querySelector("button,a");
        first&&first.focus();
      }
    }
    btn.addEventListener("click",function(){setOpen(!document.body.classList.contains("nav-open"));});
    drawer.querySelectorAll("[data-acc]").forEach(function(b){
      b.addEventListener("click",function(){
        var item=b.parentElement;
        var on=item.classList.toggle("open");
        b.setAttribute("aria-expanded",on?"true":"false");
      });
    });
    document.addEventListener("keydown",function(e){
      if(e.key==="Escape"&&document.body.classList.contains("nav-open")){setOpen(false);btn.focus();}
    });
    var close=drawer.querySelector("[data-close]");
    close&&close.addEventListener("click",function(){setOpen(false);btn.focus();});
  }

  var trackForm=document.getElementById("track-form");
  if(trackForm){
    var out=document.getElementById("track-out");
    trackForm.addEventListener("submit",function(e){
      e.preventDefault();
      var raw=(document.getElementById("pro").value||"").trim();
      var key=raw.toUpperCase().replace(/[^A-Z0-9]/g,"");
      out.hidden=false;
      if(!raw){
        out.innerHTML="<p>Enter a PRO number to see a sample result.</p>";
        return;
      }
      if(key==="TW482916"){
        out.innerHTML="<p><b>TW-482916</b> is a sample shipment, not a live load.</p>"+
          "<ol>"+
          "<li>Picked up in Peoria, IL, Monday 8:40 AM</li>"+
          "<li>Arrived at the Fairholt terminal Monday 11:15 AM</li>"+
          "<li>Departed Fairholt for St. Louis, MO, Tuesday 6:10 AM</li>"+
          "<li>Out for delivery in St. Louis, with a Thursday 8:00 AM to 12:00 PM window</li>"+
          "</ol>";
        return;
      }
      out.innerHTML="<p>This tracker is a demo and does not look up real shipments. Try the sample PRO <b>TW-482916</b>.</p>";
    });
  }

  var quote=document.getElementById("quote-form");
  if(quote){
    var done=document.getElementById("quote-done");
    function show(name,msg){
      var el=quote.querySelector('[data-err="'+name+'"]');
      if(el)el.textContent=msg||"";
      var fld=el&&el.closest(".fld");
      if(fld)fld.classList.toggle("bad",!!msg);
    }
    function clear(){
      quote.querySelectorAll("[data-err]").forEach(function(el){el.textContent="";var f=el.closest(".fld");f&&f.classList.remove("bad");});
    }
    quote.addEventListener("submit",function(e){
      e.preventDefault();
      if((quote.elements.website&&quote.elements.website.value)||"")return;
      clear();
      var ok=true;
      var required=["company","name","phone","origin","dest","pickup","weight"];
      required.forEach(function(n){
        var v=(quote.elements[n].value||"").trim();
        if(!v){show(n,"This field is required.");ok=false;}
      });
      var email=(quote.elements.email.value||"").trim();
      if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){show("email","Enter an email, or leave this blank.");ok=false;}
      var phone=(quote.elements.phone.value||"").trim();
      if(phone&&phone.replace(/\D/g,"").length<10){show("phone","Enter a phone number with at least 10 digits.");ok=false;}
      var wt=(quote.elements.weight.value||"").trim();
      if(wt&&!(parseInt(wt,10)>0)){show("weight","Enter the weight in pounds.");ok=false;}
      var equip=quote.querySelector('input[name="equip"]:checked');
      if(!equip){show("equip","Choose an equipment type.");ok=false;}
      if(!ok){
        var first=quote.querySelector(".fld.bad input, .fld.bad textarea, [data-err=\"equip\"]");
        if(first&&first.focus)first.focus();
        return;
      }
      quote.hidden=true;
      done.hidden=false;
      done.focus&&done.setAttribute("tabindex","-1");
      done.focus();
    });
  }
})();
