// ============================================================================
// Checkout & Support Configuration
// Replace DODO_CHECKOUT_URL with your live Dodo Payments checkout link.
// ============================================================================
const DODO_CHECKOUT_URL = "https://checkout.dodopayments.com/buy/pdt_0Ntr4BhcvF7wcxPuiA7gc?quantity=1&redirect_url=https://sauravchourasia.me%2Fsnip-and-ask%2Fsuccess%2F&showDiscounts=false";
const SUPPORT_EMAIL = "saurav04042004@gmail.com";
const DISCORD_URL = "https://discord.gg/hUdshmSxET";

const buyBtn = document.getElementById("buyCreditKeyBtn");
const fallbackBox = document.getElementById("checkoutFallback");

if (buyBtn && fallbackBox) {
  const checkoutUrl = DODO_CHECKOUT_URL.trim();

  if (checkoutUrl) {
    buyBtn.removeAttribute("aria-expanded");
    buyBtn.removeAttribute("aria-controls");
  }

  buyBtn.addEventListener("click", () => {
    if (checkoutUrl) {
      window.location.assign(checkoutUrl);
      return;
    }

    const isShown = !fallbackBox.hidden;
    if (isShown) {
      fallbackBox.hidden = true;
      buyBtn.setAttribute("aria-expanded", "false");
      return;
    }

    const lead = document.createElement("strong");
    lead.textContent = "Managed checkout is not live yet. ";

    const bodyText = document.createTextNode(
      "Use Free Guest Mode or BYOK in the extension, or reach out via "
    );

    const emailLink = document.createElement("a");
    emailLink.href = `mailto:${SUPPORT_EMAIL}?subject=Snip%20%26%20Ask%20Managed%20Credit%20Key`;
    emailLink.className = "inline-accent-link";
    emailLink.textContent = SUPPORT_EMAIL;

    const midText = document.createTextNode(" or ");

    const discordLink = document.createElement("a");
    discordLink.href = DISCORD_URL;
    discordLink.target = "_blank";
    discordLink.rel = "noopener";
    discordLink.className = "inline-accent-link";
    discordLink.textContent = "Discord";

    const endText = document.createTextNode(" for early access.");

    fallbackBox.replaceChildren(lead, bodyText, emailLink, midText, discordLink, endText);
    fallbackBox.hidden = false;
    buyBtn.setAttribute("aria-expanded", "true");
  });
}
