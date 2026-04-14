function applyDiscount() {
  try {
    let purchase = parseFloat(document.getElementById("purchase").value);
    let hasCoupon = document.getElementById("coupon").value === "true";

    let resultText = "";

    if (isNaN(purchase)) {
      resultText = "Error: Debes ingresar un número válido";
    } else {
      let discount = 0;

      if (purchase > 100) {
        discount = 0.20;
      } else {
        if (purchase > 50) {
          discount = 0.10;
        } else {
          discount = 0;
        }
      }

      let finalPrice = purchase - (purchase * discount);

      if (hasCoupon) {
        finalPrice = finalPrice - 5;
      } else {
        finalPrice = finalPrice;
      }

      resultText = "Precio final: $" + finalPrice;
    }

    document.getElementById("result").innerText = resultText;

  } catch (error) {
    document.getElementById("result").innerText =
      "Ocurrió un error inesperado";
  }
}