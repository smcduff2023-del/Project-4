document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".carousel");
  if (carousel && window.jQuery && window.jQuery.fn.slick) {
    window.jQuery(carousel).slick({
      accessibility: true,
      adaptiveHeight: true,
      arrows: true,
      dots: true,
      fade: true,
      infinite: false,
      slidesToScroll: 1,
      slidesToShow: 1,
    });
  }

  const addressForm = document.querySelector("#delivery-address-form");
  const status = addressForm?.querySelector("#address-form-status");
  if (addressForm && status) {
    addressForm.addEventListener("submit", (event) => {
      event.preventDefault();
      status.textContent = "Address verified for this demo. Nothing was sent or saved.";
    });

    addressForm.addEventListener("input", () => {
      status.textContent = "";
    });
  }
});