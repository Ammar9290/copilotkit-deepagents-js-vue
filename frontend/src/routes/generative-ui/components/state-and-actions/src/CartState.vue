<!-- State and actions — "Show live app state", Vue tab, second block, verbatim. The page gives no file name. -->
<script setup lang="ts">
import { useGenerativeUIState } from "@copilotkit/vue/v2/generative-ui";
import { useCartStore } from "./cart-store";
import { shopUI } from "./shop-ui";

const cart = useCartStore();
useGenerativeUIState(shopUI, "cart", () => ({ items: cart.items }));
</script>
