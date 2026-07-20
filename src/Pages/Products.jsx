import React from "react";
import { Link } from "react-router-dom";
import Lap_Top from "../assets/Images/Lap_Top.webp";

export const ProductsList = [{
    id: 1,
    title: "دوره آموزش React.js",
    slug: "react-js-course",
    category: "آموزشی",
    price: 890000,
    discount: 15,
    finalPrice: 756500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkQhs4hkcNizf3vpolER89tnAVvU2VYSbqncvvq7PF_-Tp_31Twl1cbT28&s=10",
    rating: 4.9,
    reviews: 245,
    sales: 1800,
    stock: "نامحدود",
    fileType: "ویدئو",
    fileSize: "12.5GB",
    description: "آموزش کامل React.js از مقدماتی تا پیشرفته.",
    tags: ["React", "JavaScript", "Frontend"],
    features: [
      "۳۰ ساعت آموزش",
      "پروژه محور",
      "آپدیت رایگان",
      "دسترسی دائمی"
    ]
  },

  {
    id: 2,
    title: "قالب فروشگاهی HTML",
    slug: "shop-html-template",
    category: "قالب وب",
    price: 390000,
    discount: 10,
    finalPrice: 351000,
    image: "https://faradars.org/wp-content/uploads/2017/05/fvh4c96022-svg.svg",
    rating: 4.8,
    reviews: 92,
    sales: 540,
    stock: "نامحدود",
    fileType: "ZIP",
    fileSize: "58MB",
    description: "قالب فروشگاهی مدرن و کاملاً ریسپانسیو.",
    tags: ["HTML", "CSS"],
    features: [
      "ریسپانسیو",
      "سئو",
      "سرعت بالا"
    ]
  },

  {
    id: 3,
    title: "افزونه مدیریت کاربران وردپرس",
    slug: "wordpress-user-plugin",
    category: "وردپرس",
    price: 590000,
    discount: 20,
    finalPrice: 472000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSXx2pIKjGttyhmFKcLUKzfWOu16BRVUej1tzuKMO0BQ&s=10",
    rating: 4.7,
    reviews: 160,
    sales: 980,
    stock: "نامحدود",
    fileType: "ZIP",
    fileSize: "15MB",
    description: "افزونه حرفه‌ای مدیریت کاربران.",
    tags: ["WordPress"],
    features: [
      "نصب آسان",
      "آپدیت رایگان",
      "پشتیبانی"
    ]
  },

  {
    id: 4,
    title: "کتاب آموزش JavaScript",
    slug: "javascript-ebook",
    category: "کتاب",
    price: 250000,
    discount: 5,
    finalPrice: 237500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf9anuKL_kAEW_ZX2hpT9ugEEB4LD3Xl-mYlYkGL1Bkg&s=10",
    rating: 4.6,
    reviews: 120,
    sales: 1500,
    stock: "نامحدود",
    fileType: "PDF",
    fileSize: "18MB",
    description: "کتاب جامع آموزش JavaScript.",
    tags: ["JavaScript"],
    features: [
      "۴۵۰ صفحه",
      "مثال عملی"
    ]
  },

  {
    id: 5,
    title: "پکیج آیکون Premium",
    slug: "premium-icons",
    category: "گرافیک",
    price: 180000,
    discount: 0,
    finalPrice: 180000,
    image: "https://s3-figma-hubfile-images-production-cdn-cgi.figma.com/cdn-cgi/image/format=auto,quality=85/hub/file/carousel/img/b58cee9d6fd9621833db974325e594cf87b42da0",
    rating: 4.9,
    reviews: 68,
    sales: 720,
    stock: "نامحدود",
    fileType: "SVG",
    fileSize: "45MB",
    description: "بیش از ۵۰۰۰ آیکون حرفه‌ای.",
    tags: ["Icons"],
    features: [
      "SVG",
      "PNG",
      "قابل ویرایش"
    ]
  },

  {
    id: 6,
    title: "مجموعه فونت فارسی",
    slug: "persian-font-pack",
    category: "فونت",
    price: 320000,
    discount: 25,
    finalPrice: 240000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4RJ4zrp6bE2NJjxqobmLrNYjNYrC3w5upgYpq7AFudQ&s=10",
    rating: 4.8,
    reviews: 105,
    sales: 860,
    stock: "نامحدود",
    fileType: "ZIP",
    fileSize: "120MB",
    description: "مجموعه کامل فونت‌های فارسی.",
    tags: ["Fonts"],
    features: [
      "TTF",
      "OTF",
      "WebFont"
    ]
  },

  {
    id: 7,
    title: "دوره آموزش Node.js",
    slug: "nodejs-course",
    category: "آموزشی",
    price: 990000,
    discount: 30,
    finalPrice: 693000,
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg",
    rating: 5,
    reviews: 310,
    sales: 2100,
    stock: "نامحدود",
    fileType: "Video",
    fileSize: "15GB",
    description: "آموزش Backend با Node.js.",
    tags: ["Node.js"],
    features: [
      "MongoDB",
      "Express",
      "JWT"
    ]
  },

  {
    id: 8,
    title: "UI Kit فیگما",
    slug: "figma-ui-kit",
    category: "طراحی",
    price: 420000,
    discount: 10,
    finalPrice: 378000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCO0_LvtVa0DNhxGrgNbcVGlLlRYnV4k15zr--fxy0XQ&s=10",
    rating: 4.9,
    reviews: 82,
    sales: 640,
    stock: "نامحدود",
    fileType: "FIG",
    fileSize: "85MB",
    description: "کیت حرفه‌ای طراحی رابط کاربری.",
    tags: ["Figma"],
    features: [
      "Auto Layout",
      "Dark Mode"
    ]
  },

  {
    id: 9,
    title: "پکیج موکاپ محصولات",
    slug: "mockup-pack",
    category: "گرافیک",
    price: 280000,
    discount: 15,
    finalPrice: 238000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnAdpuJXQVBp16np27sR5vt1Y74o_qJweRVfjxfl7a42qhHLgATtxqRlc&s=10",
    rating: 4.7,
    reviews: 54,
    sales: 450,
    stock: "نامحدود",
    fileType: "PSD",
    fileSize: "2.3GB",
    description: "بیش از ۲۰۰ موکاپ حرفه‌ای.",
    tags: ["Mockup"],
    features: [
      "4K",
      "Smart Object"
    ]
  },

  {
    id: 10,
    title: "مجموعه پریست Lightroom",
    slug: "lightroom-presets",
    category: "عکاسی",
    price: 210000,
    discount: 20,
    finalPrice: 168000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUNt06dsJWroKCfw3ydhstdRVkMkd82gnRQBqUJrg3b4Dcw7jTde440pxT&s=10",
    rating: 4.8,
    reviews: 130,
    sales: 980,
    stock: "نامحدود",
    fileType: "ZIP",
    fileSize: "25MB",
    description: "۵۰ پریست حرفه‌ای Lightroom.",
    tags: ["Photography"],
    features: [
      "نسخه موبایل",
      "نسخه دسکتاپ"
    ]
  }]

function Products() {
  return (
    <div className="p-5">
      <div className="grid grid-cols-4 grid-rows-3 gap-x-2 gap-y-2">
        {
          ProductsList.map((product) => (
            <Link to={`${product.id}`}>
          <div className="border border-gray-300 rounded-xl shadow-2xl shadow-black hover:opacity-70 transition-all">
            <div>
              <img src={product.image} alt="Lap_Top" />
            </div>
            <div className="p-2 mt-2 flex flex-col">
              <h3 className="text-sm">
                {product.title}
              </h3>
              <div className="mt-5 flex">
                <span className="text-xs flex items-center justify-center bg-amber-100 p-1 w-1/2 rounded-sm">
                  {product.category}
                </span>
                <span className="w-1/2 flex justify-end gap-x-1">
                  {product.rating}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="size-5 text-yellow-500"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"
                    />
                  </svg>
                </span>
              </div>
              <span className="flex justify-end mt-5 font-bold">
                49,700,000 تومان
              </span>
            </div>
          </div>
        </Link>
          ))
        }
      </div>
    </div>
  );
}

export default Products;
