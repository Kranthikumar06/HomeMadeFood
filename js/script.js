
(function(){
  var ITEMS = ["Pickles","Chekodi","Laddus","Pulihora"];
  var counts = { "Pickles":0, "Chekodi":0, "Laddus":0, "Pulihora":0 };
  var PRICES = { "Pickles":299, "Chekodi":149, "Laddus":249, "Pulihora":99 };
  var UNITS = { "Pickles":"500 g jar", "Chekodi":"250 g pack", "Laddus":"500 g box", "Pulihora":"serving" };
  var WHATSAPP = "918919671047";
  function rupees(n){ return "\u20B9" + n.toLocaleString("en-IN"); }
  function grandTotal(){ return ITEMS.reduce(function(s,n){ return s + counts[n] * PRICES[n]; }, 0); }

  var summary = document.getElementById("tray-summary");
  var viewBtn = document.getElementById("tray-view");
  var clearBtn = document.getElementById("tray-clear");
  var dialog = document.getElementById("sheet");
  var linesEl = document.getElementById("sheet-lines");
  var nameEl = document.getElementById("buyer-name");
  var phoneEl = document.getElementById("buyer-phone");
  var addressEl = document.getElementById("delivery-address");
  var landmarkEl = document.getElementById("landmark");
  var pincodeEl = document.getElementById("pincode");
  var mapsLinkEl = document.getElementById("maps-link");
  var locationBtn = document.getElementById("location-btn");
  var locationRemoveBtn = document.getElementById("location-remove");
  var locationStatus = document.getElementById("location-status");
  var formError = document.getElementById("form-error");
  var customerLocation = null;
  var msgEl = document.getElementById("message");
  var copiedNote = document.getElementById("copied-note");
  var totalRow = document.getElementById("total-row");
  var totalAmount = document.getElementById("total-amount");
  var whatsappBtn = document.getElementById("whatsapp-btn");

  function total(){ return ITEMS.reduce(function(s,n){ return s + counts[n]; }, 0); }
  function chosen(){ return ITEMS.filter(function(n){ return counts[n] > 0; }); }

  function render(){
    ITEMS.forEach(function(name){
      var el = document.querySelector('[data-count="' + name + '"]');
      if (el) el.textContent = counts[name] > 0 ? counts[name] + " in your list" : "";
    });
    var t = total();
    if (t === 0){
      summary.textContent = "Your order list is empty — add something tasty.";
      viewBtn.disabled = true;
      clearBtn.hidden = true;
    } else {
      summary.textContent = chosen().map(function(n){ return n + " \u00D7 " + counts[n]; }).join("  \u00B7  ") + "  \u2014  " + rupees(grandTotal());
      viewBtn.disabled = false;
      clearBtn.hidden = false;
    }
    renderSheet();
  }

  function renderSheet(){
    linesEl.innerHTML = "";
    if (total() === 0){
      linesEl.innerHTML = "<p>Nothing here yet — add an item from the menu.</p>";
    }
    chosen().forEach(function(name){
      var row = document.createElement("div");
      row.className = "line";
      var label = document.createElement("span");
      label.className = "name";
      label.innerHTML = "";
      label.appendChild(document.createTextNode(name));
      var unit = document.createElement("span");
      unit.className = "unit-price";
      unit.textContent = rupees(PRICES[name]) + " per " + UNITS[name] + " \u00B7 " + rupees(PRICES[name] * counts[name]);
      label.appendChild(unit);
      var qty = document.createElement("span");
      qty.className = "qty";
      var minus = document.createElement("button");
      minus.type = "button"; minus.textContent = "−";
      minus.setAttribute("aria-label", "One less " + name);
      minus.addEventListener("click", function(){ counts[name] = Math.max(0, counts[name]-1); render(); });
      var out = document.createElement("output");
      out.textContent = counts[name];
      out.setAttribute("aria-label", name + " quantity");
      var plus = document.createElement("button");
      plus.type = "button"; plus.textContent = "+";
      plus.setAttribute("aria-label", "One more " + name);
      plus.addEventListener("click", function(){ counts[name] += 1; render(); });
      qty.appendChild(minus); qty.appendChild(out); qty.appendChild(plus);
      row.appendChild(label); row.appendChild(qty);
      linesEl.appendChild(row);
    });
    var name = nameEl.value.trim();
    var phone = phoneEl.value.trim();
    var address = addressEl.value.trim();
    var landmark = landmarkEl.value.trim();
    var pincode = pincodeEl.value.trim();
    var mapsLink = mapsLinkEl.value.trim();
    var lines = chosen().map(function(n){
      return "\u2022 " + n + " \u00D7 " + counts[n] + " (" + UNITS[n] + ", " + rupees(PRICES[n]) + " each) \u2014 " + rupees(PRICES[n] * counts[n]);
    });
    var parts = [];
    parts.push("Hi! New order for your homemade food items:");
    parts.push(lines.length ? lines.join("\n") : "\u2022 (nothing selected yet)");
    if (lines.length) parts.push("Estimated total: " + rupees(grandTotal()));
    parts.push("");
    parts.push("Name: " + (name || "(please add your name)"));
    parts.push("Phone: " + (phone || "(please add your phone number)"));
    parts.push("Delivery address: " + (address || "(please add your full delivery address)"));
    if (landmark) parts.push("Landmark: " + landmark);
    parts.push("PIN code: " + (pincode || "(please add your PIN code)"));
    if (customerLocation){
      parts.push("Delivery location (tap to open in Google Maps): https://www.google.com/maps?q=" +
        customerLocation.lat.toFixed(6) + "," + customerLocation.lng.toFixed(6));
    }
    if (mapsLink){
      parts.push("Customer's Google Maps link: " + mapsLink);
    }
    if (!customerLocation && !mapsLink){
      parts.push("Delivery location: (tap \u201CUse my current location\u201D above, or paste a Google Maps link)");
    }
    parts.push("");
    parts.push("Please confirm my order and let me know when it will be delivered. Thank you!");
    msgEl.value = parts.join("\n");
    totalRow.hidden = total() === 0;
    totalAmount.textContent = rupees(grandTotal());
    whatsappBtn.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msgEl.value);
  }

  document.querySelectorAll("[data-add]").forEach(function(btn){
    btn.addEventListener("click", function(){
      counts[btn.getAttribute("data-add")] += 1;
      render();
    });
  });

  clearBtn.addEventListener("click", function(){
    ITEMS.forEach(function(n){ counts[n] = 0; });
    render();
  });

  viewBtn.addEventListener("click", function(){
    copiedNote.textContent = "";
    renderSheet();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  });
  document.getElementById("close-btn").addEventListener("click", function(){ dialog.close(); });
  dialog.addEventListener("click", function(e){ if (e.target === dialog) dialog.close(); });

  function clearError(){ formError.hidden = true; formError.textContent = ""; }
  [nameEl, phoneEl, addressEl, landmarkEl, pincodeEl, mapsLinkEl].forEach(function(el){
    el.addEventListener("input", function(){ clearError(); renderSheet(); });
  });

  function validateOrder(){
    if (total() === 0){
      formError.textContent = "Please add at least one item to your order first.";
      formError.hidden = false;
      return false;
    }
    if (!nameEl.value.trim()){
      formError.textContent = "Please add your name so we know who the order is for.";
      formError.hidden = false;
      nameEl.focus();
      return false;
    }
    if (phoneEl.value.replace(/\D/g, "").length < 10){
      formError.textContent = "Please add your 10-digit phone number so we can reach you about your delivery.";
      formError.hidden = false;
      phoneEl.focus();
      return false;
    }
    if (!addressEl.value.trim()){
      formError.textContent = "Please add your full delivery address so we can deliver to you. You can also tap \u201CUse my current location\u201D or paste a Google Maps link below.";
      formError.hidden = false;
      addressEl.focus();
      return false;
    }
    if (!/^\d{6}$/.test(pincodeEl.value.trim())){
      formError.textContent = "Please add your 6-digit PIN code.";
      formError.hidden = false;
      pincodeEl.focus();
      return false;
    }
    var mapsLink = mapsLinkEl.value.trim();
    if (mapsLink && !/^https:\/\//i.test(mapsLink)){
      formError.textContent = "That Google Maps link doesn't look complete — please paste the full link starting with https://, or clear the field.";
      formError.hidden = false;
      mapsLinkEl.focus();
      return false;
    }
    clearError();
    renderSheet();
    return true;
  }

  whatsappBtn.addEventListener("click", function(e){
    if (!validateOrder()) e.preventDefault();
  });

  function setLocationStatus(text, linkHref){
    locationStatus.textContent = "";
    locationStatus.appendChild(document.createTextNode(text));
    if (linkHref){
      locationStatus.appendChild(document.createTextNode(" "));
      var a = document.createElement("a");
      a.href = linkHref;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = "View on Google Maps";
      locationStatus.appendChild(a);
    }
    locationStatus.hidden = false;
  }

  locationBtn.addEventListener("click", function(){
    if (!navigator.geolocation){
      setLocationStatus("Location is not available on this device. Please enter your full delivery address and PIN code above — you can also paste a Google Maps link below.");
      return;
    }
    locationBtn.disabled = true;
    locationBtn.textContent = "Getting your location\u2026";
    navigator.geolocation.getCurrentPosition(function(pos){
      customerLocation = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        accuracy: pos.coords.accuracy
      };
      locationBtn.disabled = false;
      locationBtn.textContent = "Update my location";
      locationRemoveBtn.hidden = false;
      clearError();
      setLocationStatus(
        "Location added" + (customerLocation.accuracy ? " (accurate to about " + Math.round(customerLocation.accuracy) + " m)" : "") + " — it will be sent with your order.",
        "https://www.google.com/maps?q=" + customerLocation.lat.toFixed(6) + "," + customerLocation.lng.toFixed(6)
      );
      renderSheet();
    }, function(err){
      locationBtn.disabled = false;
      locationBtn.textContent = "Use my current location";
      if (err && err.code === 1){
        setLocationStatus("Location permission was not allowed. No problem — please enter your full delivery address and PIN code above, and optionally paste a Google Maps link below.");
      } else {
        setLocationStatus("We couldn't get your location just now. Please try again, or enter your full delivery address and PIN code above and optionally paste a Google Maps link below.");
      }
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
  });

  locationRemoveBtn.addEventListener("click", function(){
    customerLocation = null;
    locationRemoveBtn.hidden = true;
    locationBtn.textContent = "Use my current location";
    locationStatus.hidden = true;
    locationStatus.textContent = "";
    renderSheet();
  });

  document.getElementById("copy-btn").addEventListener("click", function(){
    if (!validateOrder()) return;
    var done = function(){ copiedNote.textContent = "Copied — paste it into your chat."; };
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(msgEl.value).then(done, function(){
        msgEl.select(); document.execCommand("copy"); done();
      });
    } else {
      msgEl.select(); document.execCommand("copy"); done();
    }
  });

  document.querySelectorAll("[data-filter]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var f = btn.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach(function(b){
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      document.querySelectorAll(".card").forEach(function(card){
        var tastes = (card.getAttribute("data-tastes") || "").split(" ");
        card.hidden = !(f === "all" || tastes.indexOf(f) !== -1);
      });
    });
  });

  render();
})();
