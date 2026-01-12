<template lang="pug">
footer.footer
  .container.footer__content
    p &copy; 2025 FinTrack. All rights reserved.
    .footer__links
      a(href="#") Privacy Policy
      a(href="#") Terms of Use
      a(href="#") Contact
</template>

<style lang="scss">
.footer {
    padding: 32px 0;
    margin-top: auto;
    border-top: 1px solid #f1f2f6;
    background-color: white;

    &__content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #95a5a6;
      font-size: 14px;
    }

    &__links {
          display: flex;
          gap: 24px;
          
          a {
              color: #95a5a6;
              text-decoration: none;
              transition: color 0.3s;
              
              &:hover {
                  color: #2c3e50;
              }
          }
    }
}
</style>