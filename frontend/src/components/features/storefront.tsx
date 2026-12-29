"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  BadgePercent,
  Heart,
  Minus,
  PackageSearch,
  Plus,
  Search,
  ShoppingCart,
  Smartphone,
  Trash2,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

import { createOrder } from "@/lib/api";
import { cn } from "@/lib/utils";
import {
  accessories,
  brands,
  rechargeNetworks,
  rechargeValues,
  repairServices,
} from "@/data/catalog";
import type { CartItem, CreateOrderRequest, Product } from "@/types/store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";

const PHONE = "201120958207";
const allProducts: Product[] = [
  ...brands.flatMap((brand) => brand.models),
  ...accessories,
  ...repairServices,
];

function formatMoney(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

function ProductCard({
  product,
  favorite,
  onFavorite,
  onView,
  onAdd,
}: {
  product: Product;
  favorite: boolean;
  onFavorite: (product: Product) => void;
  onView: (product: Product) => void;
  onAdd: (product: Product) => void;
}) {
  return (
    <Card
      className="group relative flex h-full flex-col overflow-hidden border-0 bg-white p-3 shadow-[0_8px_30px_rgba(18,38,63,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(18,38,63,0.12)]"
      style={{ borderTop: `4px solid ${product.color}` }}
    >
      <button
        type="button"
        onClick={() => onFavorite(product)}
        className={cn(
          "absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border bg-white/95 text-slate-400 shadow-sm transition hover:scale-105",
          favorite && "border-rose-100 bg-rose-50 text-rose-500",
        )}
        aria-label={favorite ? "إزالة من المفضلة" : "أضف للمفضلة"}
      >
        <Heart className="h-4 w-4" fill={favorite ? "currentColor" : "none"} />
      </button>

      <button
        type="button"
        onClick={() => onView(product)}
        className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-slate-50"
        aria-label={`عرض ${product.name}`}
      >
        {product.image ? (
          // Legacy Pexels and Mobizil URLs are visual placeholders.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ) : (
          <span className="text-5xl" role="img" aria-label={product.name}>
            {product.emoji ?? "📦"}
          </span>
        )}
      </button>

      <button type="button" onClick={() => onView(product)} className="mt-3 text-right">
        <h3 className={cn("min-h-10 text-sm font-extrabold leading-5 text-[#14202e]", product.kind === "mobile" && "ltr:text-left")} dir={product.kind === "mobile" ? "ltr" : "rtl"}>
          {product.name}
        </h3>
      </button>
      <p className="mt-1 text-sm font-black text-emerald-700">
        {product.price > 0 ? `${formatMoney(product.price)} ج.م` : "السعر عند الاستفسار"}
      </p>
      <div className="mt-auto grid gap-2 pt-3">
        {product.price > 0 && (
          <Button className="h-9 bg-[#f2b705] text-[#12263f] hover:bg-[#ffd64d]" onClick={() => onAdd(product)}>
            <ShoppingCart className="h-4 w-4" />
            أضف للسلة
          </Button>
        )}
        <Button variant="outline" className="h-9 border-slate-200" onClick={() => onView(product)}>
          التفاصيل
        </Button>
      </div>
    </Card>
  );
}

export default function Storefront() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("0");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [checkout, setCheckout] = useState(false);
  const [rechargeNetwork, setRechargeNetwork] = useState("فودافون");
  const [rechargeNumber, setRechargeNumber] = useState("");
  const [rechargeAmount, setRechargeAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [rechargeProducts, setRechargeProducts] = useState<Record<string, Product>>({});
  const productMap = useMemo(
    () =>
      new Map([
        ...allProducts.map((product) => [product.id, product] as const),
        ...Object.entries(rechargeProducts),
      ]),
    [rechargeProducts],
  );

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const savedCart = JSON.parse(localStorage.getItem("akkad-cart") ?? "[]") as CartItem[];
        const savedFavorites = JSON.parse(localStorage.getItem("akkad-favs") ?? "[]") as string[];
        const savedRecharge = JSON.parse(
          localStorage.getItem("akkad-rc") ??
            localStorage.getItem("akkad-recharge") ??
            "{}",
        ) as Record<string, Product>;
        setCart(Array.isArray(savedCart) ? savedCart : []);
        setFavorites(Array.isArray(savedFavorites) ? savedFavorites : []);
        setRechargeProducts(
          savedRecharge && typeof savedRecharge === "object" ? savedRecharge : {},
        );
      } catch {
        setCart([]);
        setFavorites([]);
        setRechargeProducts({});
      }
      setHydrated(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("akkad-cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("akkad-favs", JSON.stringify(favorites));
  }, [favorites, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("akkad-rc", JSON.stringify(rechargeProducts));
  }, [rechargeProducts, hydrated]);

  const cartProducts = cart
    .map((item) => ({ item, product: productMap.get(item.id) }))
    .filter((entry): entry is { item: CartItem; product: Product } => Boolean(entry.product));

  const cartCount = cartProducts.reduce((sum, entry) => sum + entry.item.quantity, 0);
  const cartTotal = cartProducts.reduce(
    (sum, entry) => sum + entry.product.price * entry.item.quantity,
    0,
  );

  const normalizedQuery = query.trim().toLowerCase();

  function matches(product: Product) {
    return (
      !normalizedQuery ||
      `${product.name} ${product.brand}`.toLowerCase().includes(normalizedQuery)
    );
  }

  function sortProducts(products: Product[]) {
    if (sort === "0") return products;
    return [...products].sort((a, b) => {
      if (a.price === 0) return 1;
      if (b.price === 0) return -1;
      return sort === "1" ? a.price - b.price : b.price - a.price;
    });
  }

  function addToCart(product: Product) {
    if (product.price <= 0) return;
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { id: product.id, quantity: 1 }];
    });
    toast.success("تمت الإضافة للسلة");
  }

  function toggleFavorite(product: Product) {
    setFavorites((current) =>
      current.includes(product.id)
        ? current.filter((id) => id !== product.id)
        : [...current, product.id],
    );
  }

  function updateQuantity(id: string, change: number) {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + change } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function addRecharge(amount: number) {
    const number = rechargeNumber.replace(/\s+/g, "");
    if (!/^\+?[0-9]{8,15}$/.test(number) || amount < 5 || amount > 5000) {
      toast.error("تحقق من رقم الهاتف والمبلغ");
      return;
    }
    const recharge: Product = {
      id: `recharge-${rechargeNetwork}-${number}-${amount}`,
      name: `شحن ${rechargeNetwork} ${formatMoney(amount)} جنيه للرقم ${number}`,
      brand: "شحن الرصيد",
      price: amount,
      color: "#12263f",
      kind: "recharge",
      emoji: "💳",
    };
    setCart((current) => {
      const existing = current.find((item) => item.id === recharge.id);
      if (existing) {
        return current.map((item) =>
          item.id === recharge.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...current, { id: recharge.id, quantity: 1 }];
    });
    setRechargeProducts((current) => ({
      ...current,
      [recharge.id]: recharge,
    }));
    toast.success("تم إضافة الشحن للسلة");
  }

  async function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cartProducts.length) {
      toast.error("السلة فاضية");
      return;
    }

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const phone = String(form.get("phone") ?? "");
    const address = String(form.get("address") ?? "");
    const payment = paymentMethod;

    if (!name || !phone || !address || !payment) {
      toast.error("أكمل بيانات الطلب");
      return;
    }

    const lines = cartProducts.map(
      ({ item, product }) =>
        `• ${product.name} × ${item.quantity} = ${formatMoney(product.price * item.quantity)} ج.م`,
    );
    const message = [
      "طلب جديد - ستور فون العقاد",
      ...lines,
      `الإجمالي: ${formatMoney(cartTotal)} ج.م`,
      `الاسم: ${name}`,
      `الموبايل: ${phone}`,
      `العنوان: ${address}`,
      `الدفع: ${payment}`,
    ].join("\n");

    const firstItem = cartProducts[0].product;
    const payload: CreateOrderRequest = {
      productName: firstItem.name,
      price: cartTotal,
      selectedOption: `${payment} - ${lines.join(" | ")}`,
    };

    try {
      await createOrder(payload);
    } catch {
      toast.error("تم تجهيز الطلب، لكن فشل تسجيله بالسيرفر");
    }

    window.open(
      `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setCart([]);
    setCheckout(false);
    setPaymentMethod("");
    setCartOpen(false);
    toast.success("تم إرسال الطلب إلى واتساب");
  }

  const favoriteProducts = favorites
    .map((id) => productMap.get(id))
    .filter((product): product is Product => Boolean(product));

  return (
    <div className="min-h-screen bg-[#eef3f8] text-[#14202e]">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#12263f] text-white shadow-lg">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-3 px-4 py-3">
          <a href="#top" className="flex items-center gap-2 whitespace-nowrap text-lg font-black">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f2b705] text-[#12263f]">
              <Smartphone className="h-5 w-5" />
            </span>
            <span>ستور فون <b className="text-[#f2b705]">العقاد</b></span>
          </a>

          <div className="order-3 flex w-full items-center gap-2 md:order-none md:ml-auto md:mr-auto md:w-[min(520px,40vw)]">
            <div className="relative flex-1">
              <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="ابحث عن موبايل أو إكسسوار..."
                className="h-11 border-0 bg-white pr-10 text-[#14202e]"
              />
            </div>
            <Select value={sort} onValueChange={(value) => value && setSort(value)}>
              <SelectTrigger className="h-11 w-[150px] border-0 bg-white text-[#14202e]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">الافتراضي</SelectItem>
                <SelectItem value="1">السعر الأقل</SelectItem>
                <SelectItem value="-1">السعر الأعلى</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            variant="ghost"
            className="mr-auto border border-[#f2b705]/60 text-white hover:bg-[#f2b705] hover:text-[#12263f]"
            onClick={() => setWishlistOpen(true)}
          >
            <Heart className="h-4 w-4" />
            المفضلة
            <span className="rounded-full bg-white/15 px-2">{favorites.length}</span>
          </Button>
          <Button
            className="border border-[#f2b705] bg-transparent text-white hover:bg-[#f2b705] hover:text-[#12263f]"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingCart className="h-4 w-4" />
            السلة ({cartCount})
          </Button>
        </div>

        <nav className="mx-auto flex max-w-[1280px] gap-2 overflow-x-auto px-4 pb-3" aria-label="الماركات">
          {brands.map((brand) => (
            <a key={brand.id} href={`#${brand.id}`} className="whitespace-nowrap rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold transition hover:bg-[#f2b705] hover:text-[#12263f]">
              {brand.name}
            </a>
          ))}
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-[1280px] px-4 pb-28 pt-5">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-[#12263f] via-[#1b4167] to-[#2d638e] px-6 py-10 text-white shadow-xl md:px-10">
          <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full bg-[#f2b705]/10 blur-2xl" />
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-[#f2b705]">
              <BadgePercent className="h-4 w-4" />
              عروض أصلية وأسعار مميزة
            </span>
            <h1 className="mt-4 text-3xl font-black leading-tight md:text-5xl">أحدث الموبايلات والإكسسوارات في مكان واحد</h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-200 md:text-base">
              موبايلات أصلية، شحن رصيد، صيانة موثوقة وإكسسوارات مختارة بعناية.
            </p>
          </div>
        </section>

        <section id="mobiles" className="pt-10">
          <div className="mb-6 flex items-end justify-between border-b border-slate-200 pb-3">
            <div>
              <p className="text-xs font-bold text-[#c09200]">تشكيلة 2026</p>
              <h2 className="mt-1 border-r-4 border-[#f2b705] pr-3 text-2xl font-black">الموبايلات</h2>
            </div>
            <PackageSearch className="hidden h-8 w-8 text-slate-300 sm:block" />
          </div>

          {brands.map((brand) => {
            const filtered = sortProducts(brand.models.filter(matches));
            if (!filtered.length) return null;
            return (
              <div key={brand.id} className="mb-10">
                <h3 id={brand.id} className="mb-3 scroll-mt-44 text-lg font-black text-[#12263f]">
                  {brand.name}
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                  {filtered.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      favorite={favorites.includes(product.id)}
                      onFavorite={toggleFavorite}
                      onView={setSelected}
                      onAdd={addToCart}
                    />
                  ))}
                </div>
              </div>
            );
          })}

          {normalizedQuery &&
            !brands.some((brand) => brand.models.some(matches)) &&
            !accessories.some(matches) &&
            !repairServices.some(matches) && (
              <p className="rounded-2xl bg-white py-12 text-center text-slate-500">مفيش نتائج للبحث ده.</p>
            )}
        </section>

        <section id="accessories" className="pt-6">
          <h2 className="mb-5 border-r-4 border-[#f2b705] pr-3 text-2xl font-black">الإكسسوارات</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {sortProducts(accessories.filter(matches)).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                favorite={favorites.includes(product.id)}
                onFavorite={toggleFavorite}
                onView={setSelected}
                onAdd={addToCart}
              />
            ))}
          </div>
        </section>

        <section id="repair" className="pt-10">
          <h2 className="mb-5 border-r-4 border-[#f2b705] pr-3 text-2xl font-black">الصيانة</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {repairServices.filter(matches).map((product) => (
              <Card key={product.id} className="flex min-h-40 flex-col items-center justify-center border-0 p-4 text-center shadow-[0_8px_30px_rgba(18,38,63,0.07)]">
                <Wrench className="mb-3 h-7 w-7 text-[#f2b705]" />
                <h3 className="font-black">{product.name}</h3>
                <p className="mt-1 text-sm font-bold text-slate-500">السعر بعد الفحص</p>
                <Button
                  className="mt-4 h-9 bg-[#12263f]"
                  onClick={() =>
                    window.open(
                      `https://wa.me/${PHONE}?text=${encodeURIComponent(`عايز أحجز صيانة: ${product.name}`)}`,
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                >
                  احجز صيانة
                </Button>
              </Card>
            ))}
          </div>
        </section>

        <section id="cards" className="pt-10">
          <h2 className="mb-5 border-r-4 border-[#f2b705] pr-3 text-2xl font-black">شحن الرصيد والكروت</h2>
          <div className="grid gap-4 rounded-3xl bg-white p-4 shadow-[0_12px_40px_rgba(18,38,63,0.08)] lg:grid-cols-[300px_1fr]">
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="grid gap-3">
                <label className="text-sm font-bold">الشبكة</label>
                <Select value={rechargeNetwork} onValueChange={(value) => value && setRechargeNetwork(value)}>
                  <SelectTrigger className="bg-white"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {rechargeNetworks.map((network) => (
                      <SelectItem key={network.name} value={network.name}>{network.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <label className="text-sm font-bold">رقم الهاتف</label>
                <Input
                  value={rechargeNumber}
                  onChange={(event) => setRechargeNumber(event.target.value)}
                  inputMode="tel"
                  placeholder="01xxxxxxxxx"
                  className="bg-white"
                />
                <label className="text-sm font-bold">المبلغ بالجنيه</label>
                <Input
                  value={rechargeAmount}
                  onChange={(event) => setRechargeAmount(event.target.value)}
                  type="number"
                  min={5}
                  max={5000}
                  placeholder="مثلاً 50"
                  className="bg-white"
                />
                <Button
                  className="mt-1 bg-[#f2b705] text-[#12263f] hover:bg-[#ffd64d]"
                  onClick={() => addRecharge(Number(rechargeAmount))}
                  disabled={!rechargeAmount}
                >
                  <Zap className="h-4 w-4" />
                  أضف الشحن للسلة
                </Button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {rechargeNetworks.map((network) => (
                <Card key={network.name} className="border-slate-200 p-4" style={{ borderTop: `4px solid ${network.color}` }}>
                  <h3 className="text-lg font-black" style={{ color: network.color }}>كروت {network.name}</h3>
                  <p className="mt-1 text-xs text-slate-500">أدخل الرقم ثم اختر الفئة</p>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {rechargeValues.map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => {
                          setRechargeNetwork(network.name);
                          addRecharge(value);
                        }}
                        className="rounded-lg border border-slate-200 px-2 py-2 text-sm font-black transition hover:border-[#f2b705] hover:bg-[#f2b705]"
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <footer className="mt-10 text-center text-xs text-slate-500">
          صور الأجهزة للعرض التوضيحي — الأسعار قابلة للتحديث حسب التوفر
        </footer>
      </main>

      <nav className="fixed bottom-0 inset-x-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-xl justify-around">
          {[
            ["mobiles", "📱", "الموبايلات"],
            ["accessories", "🎧", "الإكسسوارات"],
            ["repair", "🔧", "الصيانة"],
            ["cards", "💳", "الشحن"],
          ].map(([id, icon, label]) => (
            <a key={id} href={`#${id}`} className="flex min-w-20 flex-col items-center py-2 text-xs font-black text-[#12263f]">
              <span className="text-lg">{icon}</span>
              {label}
            </a>
          ))}
          <button type="button" onClick={() => setWishlistOpen(true)} className="flex min-w-20 flex-col items-center py-2 text-xs font-black text-[#12263f]">
            <Heart className="h-[18px] w-[18px]" />
            المفضلة
          </button>
        </div>
      </nav>

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto" dir="rtl">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle dir={selected.kind === "mobile" ? "ltr" : "rtl"}>{selected.name}</DialogTitle>
              </DialogHeader>
              {selected.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={selected.image} alt={selected.name} className="mx-auto h-52 w-full rounded-2xl object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="grid h-44 place-items-center rounded-2xl bg-slate-50 text-7xl">{selected.emoji}</div>
              )}
              <p className="text-lg font-black text-emerald-700">
                {selected.price > 0 ? `${formatMoney(selected.price)} ج.م` : "السعر عند الاستفسار"}
              </p>
              {selected.specs && (
                <dl className="divide-y rounded-xl border">
                  {selected.specs.map((spec) => {
                    const separatorIndex = spec.indexOf(":");
                    const [label, value] =
                      separatorIndex >= 0
                        ? [spec.slice(0, separatorIndex), spec.slice(separatorIndex + 1)]
                        : [spec, ""];
                    return (
                      <div key={spec} className="grid grid-cols-[130px_1fr] gap-3 px-3 py-2 text-sm">
                        <dt className="font-bold text-slate-500">{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    );
                  })}
                </dl>
              )}
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={() => toggleFavorite(selected)}
                >
                  <Heart className="h-4 w-4" fill={favorites.includes(selected.id) ? "currentColor" : "none"} />
                  {favorites.includes(selected.id) ? "إزالة المفضلة" : "أضف للمفضلة"}
                </Button>
                {selected.price > 0 ? (
                  <Button className="bg-[#f2b705] text-[#12263f] hover:bg-[#ffd64d]" onClick={() => addToCart(selected)}>
                    <ShoppingCart className="h-4 w-4" />
                    أضف للسلة
                  </Button>
                ) : (
                  <Button
                    className="bg-[#25d366] text-[#08311a]"
                    onClick={() =>
                      window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(`عايز أستفسر عن: ${selected.name}`)}`, "_blank")
                    }
                  >
                    اسأل على واتساب
                  </Button>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={wishlistOpen} onOpenChange={setWishlistOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto" dir="rtl">
          <DialogHeader><DialogTitle>المفضلة</DialogTitle></DialogHeader>
          {favoriteProducts.length ? (
            <div className="divide-y">
              {favoriteProducts.map((product) => (
                <div key={product.id} className="flex items-center gap-3 py-3">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-slate-100 text-2xl">{product.emoji ?? "📱"}</div>
                  <div className="flex-1">
                    <p className="font-black">{product.name}</p>
                    <p className="text-sm text-emerald-700">{product.price ? `${formatMoney(product.price)} ج.م` : "السعر عند الاستفسار"}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => toggleFavorite(product)} aria-label="إزالة">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-slate-500">قائمة المفضلة فاضية.</p>
          )}
        </DialogContent>
      </Dialog>

      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent side="right" className="w-full sm:max-w-lg" dir="rtl">
          <SheetHeader>
            <SheetTitle>{checkout ? "بيانات الطلب والدفع" : "السلة"}</SheetTitle>
          </SheetHeader>

          {!checkout ? (
            <div className="mt-4 flex h-[calc(100%-32px)] flex-col">
              <div className="flex-1 divide-y overflow-y-auto">
                {cartProducts.length ? cartProducts.map(({ item, product }) => (
                  <div key={item.id} className="flex items-center gap-3 py-4">
                    <div className="grid h-12 w-12 place-items-center rounded-lg bg-slate-100 text-2xl">{product.emoji ?? "📱"}</div>
                    <div className="flex-1">
                      <p className="font-black">{product.name}</p>
                      <p className="text-sm text-emerald-700">{formatMoney(product.price)} ج.م</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button size="icon" variant="outline" onClick={() => updateQuantity(item.id, -1)} aria-label="نقص"><Minus className="h-3 w-3" /></Button>
                      <span className="w-8 text-center font-black">{item.quantity}</span>
                      <Button size="icon" variant="outline" onClick={() => updateQuantity(item.id, 1)} aria-label="زيادة"><Plus className="h-3 w-3" /></Button>
                    </div>
                    <Button size="icon" variant="ghost" onClick={() => setCart((current) => current.filter((entry) => entry.id !== item.id))} aria-label="حذف">
                      <Trash2 className="h-4 w-4 text-rose-500" />
                    </Button>
                  </div>
                )) : (
                  <p className="py-16 text-center text-slate-500">السلة فاضية.</p>
                )}
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-black">
                  <span>الإجمالي</span>
                  <span>{formatMoney(cartTotal)} ج.م</span>
                </div>
                <Button className="mt-4 w-full bg-[#f2b705] text-[#12263f] hover:bg-[#ffd64d]" disabled={!cartProducts.length} onClick={() => setCheckout(true)}>
                  إتمام الطلب
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={placeOrder} className="mt-4 grid gap-3">
              <label className="grid gap-1 text-sm font-bold">الاسم<Input name="name" required autoComplete="name" /></label>
              <label className="grid gap-1 text-sm font-bold">رقم الموبايل<Input name="phone" type="tel" required autoComplete="tel" placeholder="01xxxxxxxxx" /></label>
              <label className="grid gap-1 text-sm font-bold">العنوان<Input name="address" required autoComplete="street-address" /></label>
              <label className="grid gap-1 text-sm font-bold">طريقة الدفع
                <Select value={paymentMethod} onValueChange={(value) => value && setPaymentMethod(value)} required>
                  <SelectTrigger><SelectValue placeholder="اختار طريقة الدفع" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="كاش عند الاستلام">كاش عند الاستلام</SelectItem>
                    <SelectItem value="InstaPay">InstaPay</SelectItem>
                    <SelectItem value="محفظة إلكترونية">محفظة إلكترونية</SelectItem>
                    <SelectItem value="فيزا">فيزا</SelectItem>
                  </SelectContent>
                </Select>
              </label>
              <div className="mt-2 rounded-xl bg-slate-50 p-3">
                <div className="flex justify-between font-black"><span>الإجمالي</span><span>{formatMoney(cartTotal)} ج.م</span></div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button type="button" variant="outline" onClick={() => setCheckout(false)}>رجوع للسلة</Button>
                <Button type="submit" className="bg-[#25d366] text-[#08311a] hover:bg-[#1fb958]">إرسال الطلب على واتساب</Button>
              </div>
            </form>
          )}
        </SheetContent>
      </Sheet>
      <Toaster richColors position="top-center" dir="rtl" />
    </div>
  );
}
