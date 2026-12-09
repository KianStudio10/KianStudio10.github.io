/* =====================================================
   KIAN STUDIO
   POSTS SYSTEM — Version 1.0
   Comments + Likes + Modal + Animations
===================================================== */

(() => {
    "use strict";

    /* ===============================
       1. POSTS DATA
    =============================== */

    const posts = {
        "studio-beginning": {
            meta: "داستان استودیو / یادداشت آغازین",
            title: "اولین روز Kian Studio",
            body: `
هر مسیری از یک نقطه شروع می‌شود.

Kian Studio هم از یک ایده شروع شد؛ ایده‌ای برای ساختن بازی‌ها و نرم‌افزارهایی که بتوانند تجربه‌ای تازه برای مخاطبان ایجاد کنند.

از همان روزهای اول، تصمیم گرفتیم یادگیری را متوقف نکنیم، ایده‌هایمان را به پروژه تبدیل کنیم و قدم‌به‌قدم پیش برویم.

شاید شروع مسیر ساده بود، اما هدف ما همیشه بزرگ‌تر از یک پروژه بوده است.

این پست، آغاز دفتر خاطرات Kian Studio است.

اینجا قرار است اتفاقات، پیشرفت‌ها و لحظه‌های مهم مسیرمان را ثبت کنیم.
`
        },

        "the-past-status": {
            meta: "توسعه بازی / The Past",
            title: "The Past در چه وضعیتی است؟",
            body: `
The Past یکی از پروژه‌های اصلی بازی‌سازی Kian Studio است.

این بازی در حال توسعه است و تمرکز فعلی ما روی ساخت محیط‌ها، طراحی منوها، رابط کاربری، صداگذاری و بخش‌های مختلف تجربه بازی قرار دارد.

فضای بازی با حال‌وهوای ترسناک، رازآلود و داستان‌محور طراحی می‌شود.

The Past در سه فصل برنامه‌ریزی شده است و فعلاً تمرکز اصلی ما روی فصل اول قرار دارد.

هنوز کارهای زیادی باقی مانده و ما قدم‌به‌قدم در حال پیشرفت هستیم.

خبرهای جدید پروژه را در همین صفحه منتشر می‌کنیم.
`
        },

        "studio-intro": {
            meta: "معرفی / Kian Studio",
            title: "Kian Studio را بیشتر بشناسید",
            body: `
به Kian Studio خوش آمدید!

Kian Studio یک استودیوی مستقل در زمینه بازی‌سازی و توسعه نرم‌افزار است.

هدف ما ساخت تجربه‌های تازه، توسعه ایده‌های خلاقانه و یادگیری فناوری‌های جدید است.

در بخش بازی‌سازی، به داستان‌گویی، طراحی محیط و ساخت دنیاهای متفاوت علاقه داریم.

در بخش نرم‌افزار نیز تلاش می‌کنیم ابزارهایی کاربردی و مفید توسعه دهیم.

شعار ما:

«دنیایی تازه، داستانی تازه»

این تازه شروع مسیر ماست.
`
        },

        "software-roadmap": {
            meta: "نرم‌افزار / پروژه‌ها",
            title: "نرم‌افزارهایی که می‌خواهیم بسازیم",
            body: `
Kian Studio فقط به بازی‌سازی محدود نمی‌شود.

ما قصد داریم در کنار بازی‌ها، نرم‌افزارهای کاربردی نیز توسعه دهیم.

برخی از پروژه‌های ما:

HUMA Converter:
ابزاری برای تبدیل و مدیریت بسته‌های HUMA OS.

HTA — Html To Apk:
پروژه‌ای برای ساده‌تر کردن مسیر تبدیل پروژه‌های HTML به اپلیکیشن اندروید.

علاوه بر این‌ها، ایده‌های دیگری نیز برای ساخت ابزارهای جدید داریم.

هدف ما این است که هر پروژه را با یادگیری و پیشرفت بیشتر توسعه دهیم.
`
        },

        "our-future": {
            meta: "چشم‌انداز / آینده",
            title: "آینده Kian Studio",
            body: `
ما برای آینده Kian Studio برنامه‌های زیادی داریم.

می‌خواهیم بازی‌های بیشتری بسازیم، نرم‌افزارهای کاربردی توسعه دهیم و کیفیت پروژه‌هایمان را بهتر کنیم.

در مسیر پیش رو، یادگیری فناوری‌های جدید و تجربه ایده‌های متفاوت اهمیت زیادی دارد.

قرار نیست همه‌چیز یک‌شبه اتفاق بیفتد.

هر پروژه یک تجربه تازه است و هر قدم ما را به هدفمان نزدیک‌تر می‌کند.

این پایان داستان نیست؛

این فقط شروع یک مسیر تازه است.
`
        }
    };


    /* ===============================
       2. ELEMENTS
    =============================== */

    const modal = document.getElementById("postModal");

    const modalTitle = document.getElementById("modalTitle");
    const modalMeta = document.getElementById("modalMeta");
    const modalBody = document.getElementById("modalBody");

    const likeButton = document.getElementById("likeButton");
    const likeCount = document.getElementById("likeCount");

    const commentTotal = document.getElementById("commentTotal");
    const commentForm = document.getElementById("commentForm");
    const commentsList = document.getElementById("commentsList");

    const nameInput = document.getElementById("commentName");
    const textInput = document.getElementById("commentText");

    let activePost = null;
    let previousFocus = null;


    /* ===============================
       3. STORAGE SYSTEM
    =============================== */

    function storageGet(key, fallback = null) {
        try {
            const value = localStorage.getItem(key);

            if (value === null) {
                return fallback;
            }

            return value;
        } catch (error) {
            console.warn("Storage read error:", error);
            return fallback;
        }
    }


    function storageSet(key, value) {
        try {
            localStorage.setItem(key, value);
            return true;
        } catch (error) {
            console.warn("Storage save error:", error);
            return false;
        }
    }


    function storageRemove(key) {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.warn("Storage remove error:", error);
        }
    }


    function getComments(postId) {
        try {
            const data = JSON.parse(
                storageGet(`ks_posts_comments_${postId}`, "[]")
            );

            return Array.isArray(data) ? data : [];
        } catch {
            return [];
        }
    }


    function getLikes(postId) {
        const value = Number(
            storageGet(`ks_posts_likes_${postId}`, "0")
        );

        return Number.isFinite(value) && value >= 0
            ? value
            : 0;
    }


    function hasLiked(postId) {
        return storageGet(
            `ks_posts_liked_${postId}`,
            "no"
        ) === "yes";
    }


    /* ===============================
       4. OPEN POST
    =============================== */

    function openPost(postId) {

        const post = posts[postId];

        if (!post || !modal) {
            return;
        }

        activePost = postId;

        previousFocus = document.activeElement;

        modalTitle.textContent = post.title;
        modalMeta.textContent = post.meta;
        modalBody.textContent = post.body;

        updateLikeButton();
        renderComments();

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        const closeButton = modal.querySelector(".modal-close");

        if (closeButton) {
            closeButton.focus();
        }
    }


    /* ===============================
       5. CLOSE POST
    =============================== */

    function closePost() {

        if (!modal) {
            return;
        }

        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        activePost = null;

        if (
            previousFocus &&
            typeof previousFocus.focus === "function"
        ) {
            previousFocus.focus();
        }
    }


    /* ===============================
       6. OPEN BUTTONS
    =============================== */

    document.querySelectorAll("[data-open-post]").forEach(button => {

        button.addEventListener("click", () => {

            const postId = button.dataset.openPost;

            openPost(postId);

        });

    });


    /* ===============================
       7. CLOSE BUTTONS
    =============================== */

    document.querySelectorAll("[data-close-modal]").forEach(button => {

        button.addEventListener("click", closePost);

    });


    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            modal &&
            modal.classList.contains("open")
        ) {
            closePost();
        }

    });


    /* ===============================
       8. LIKE SYSTEM
    =============================== */

    function updateLikeButton() {

        if (!activePost || !likeButton) {
            return;
        }

        const liked = hasLiked(activePost);

        const count = getLikes(activePost);

        likeButton.classList.toggle("liked", liked);

        likeButton.setAttribute(
            "aria-pressed",
            String(liked)
        );

        const heart = likeButton.querySelector(".heart");

        if (heart) {
            heart.textContent = liked ? "♥" : "♡";
        }

        if (likeCount) {
            likeCount.textContent =
                count.toLocaleString("fa-IR");
        }
    }


    if (likeButton) {

        likeButton.addEventListener("click", () => {

            if (!activePost) {
                return;
            }

            const countKey =
                `ks_posts_likes_${activePost}`;

            const likedKey =
                `ks_posts_liked_${activePost}`;

            let count = getLikes(activePost);

            if (hasLiked(activePost)) {

                count = Math.max(0, count - 1);

                storageRemove(likedKey);

            } else {

                count++;

                storageSet(likedKey, "yes");

            }

            storageSet(countKey, String(count));

            updateLikeButton();

        });

    }


    /* ===============================
       9. COMMENT RENDERING
    =============================== */

    function renderComments() {

        if (!activePost || !commentsList) {
            return;
        }

        const comments = getComments(activePost);

        commentsList.replaceChildren();

        if (commentTotal) {

            commentTotal.textContent =
                `${comments.length.toLocaleString("fa-IR")} نظر`;

        }

        if (comments.length === 0) {

            const empty = document.createElement("p");

            empty.className = "empty-comments";

            empty.textContent =
                "هنوز نظری ثبت نشده؛ اولین نفر باش!";

            commentsList.appendChild(empty);

            return;
        }

        comments.slice().reverse().forEach(comment => {

            const item = document.createElement("article");

            item.className = "comment-item";

            const header = document.createElement("div");

            header.className = "comment-head";

            const name = document.createElement("strong");

            name.textContent = comment.name;

            const date = document.createElement("time");

            date.textContent = comment.date;

            const message = document.createElement("p");

            message.textContent = comment.text;

            header.append(name, date);

            item.append(header, message);

            commentsList.appendChild(item);

        });

    }


    /* ===============================
       10. ADD COMMENT
    =============================== */

    if (commentForm) {

        commentForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!activePost) {
                return;
            }

            const name = nameInput.value.trim();

            const message = textInput.value.trim();

            if (!name || !message) {
                return;
            }

            if (name.length > 35) {
                alert("اسم شما نباید بیشتر از ۳۵ کاراکتر باشد.");
                return;
            }

            if (message.length > 500) {
                alert("متن کامنت نباید بیشتر از ۵۰۰ کاراکتر باشد.");
                return;
            }

            const comments = getComments(activePost);

            const newComment = {

                name: name,

                text: message,

                date: new Date().toLocaleDateString("fa-IR")

            };

            comments.push(newComment);

            const saved = storageSet(
                `ks_posts_comments_${activePost}`,
                JSON.stringify(comments)
            );

            if (!saved) {

                alert(
                    "ذخیره کامنت انجام نشد. فضای ذخیره‌سازی مرورگر را بررسی کنید."
                );

                return;
            }

            textInput.value = "";

            renderComments();

        });

    }


    /* ===============================
       11. CARD ANIMATIONS
    =============================== */

    const cards = document.querySelectorAll(".post-card");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        cards.forEach(card => {

            observer.observe(card);

        });

    } else {

        cards.forEach(card => {

            card.classList.add("is-visible");

        });

    }


    /* ===============================
       12. CURRENT YEAR
    =============================== */

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    /* ===============================
       13. INITIALIZATION
    =============================== */

    console.log(
        "%cKIAN STUDIO",
        "font-size:22px;font-weight:bold;color:#fff;background:#000;padding:10px;"
    );

    console.log(
        "%cPosts system initialized successfully.",
        "color:#888;font-size:12px;"
    );

})();
