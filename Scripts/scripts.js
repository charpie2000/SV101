function scrollToTop() {
    try {
        window.parent.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    } catch (e) {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}

/*Another scroll to top option*/
/*
$('.scrolltotopplease').on('click', function(e) {
  e.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
*/