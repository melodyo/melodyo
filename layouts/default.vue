<template>
  <div>
    <!-- <div class="preloader">
      <img
        src="~assets/images/loader.png"
        width="75"
        class="preloader__image"
        alt=""
      />
    </div> -->

    <div class="page-wrapper">
      <navbar />
      <nuxt />
    </div>

    <a href="#" data-target="html" class="scroll-to-target scroll-to-top">
      <i class="fa fa-angle-up" />
    </a>

    <script src="~/assets/js/jquery-3.5.0.min.js"></script>
    <script src="~/assets/js/bootstrap.bundle.min.js"></script>
    <script src="~/assets/js/bootstrap-select.min.js"></script>
    <script src="~/assets/js/bootstrap-datepicker.min.js"></script>
    <script src="~/assets/js/isotope.js"></script>
    <script src="~/assets/js/jquery.ajaxchimp.min.js"></script>
    <script src="~/assets/js/jquery.waypoints.min.js"></script>
    <script src="~/assets/js/jquery.counterup.min.js"></script>
    <script src="~/assets/js/jquery.magnific-popup.min.js"></script>
    <script src="~/assets/js/jquery.validate.min.js"></script>
    <script src="~/assets/js/owl.carousel.min.js"></script>
    <script src="~/assets/js/TweenMax.min.js"></script>
    <script src="~/assets/js/swiper.min.js"></script>
    <script src="~/assets/js/wow.js"></script>
    <script src="~/assets/js/theme.js"></script>
  </div>
</template>

<script>
import Navbar from '~/components/layouts/Navbar.vue'

export default {
  components: { Navbar }
}
</script>
