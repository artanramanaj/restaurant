import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      topbar: {
        heading: "delicious, quality",
      },
      nav: {
        home: "Home",
        about: "About",
        cart: "Cart",
        jobs: "Jobs",
        contact: "Contact",
        myOrders: "My Orders",
      },
      dropdown: {
        welcome: "Welcome",
        profile: "Profile",
        myOrders: "My Orders",
        admin: "Admin",
        logout: "Logout",
      },
      auth: {
        login: "Login",
        register: "Register",
        logoutFailed: "Logout failed",
      },
      banner: {
        heading: "Good Food. Good Mood.",
        description:
          "Enjoy freshly prepared dishes made with quality ingredients and real care. Whether you’re here for a quick bite or a relaxed meal, we’re ready to serve food that brings people together.",
      },
      about: {
        storyButton: "Our Story",
        title: "A Taste of Tradition",
        description:
          "For years we have been serving our community with recipes passed down through generations. Every dish is prepared with fresh ingredients and the same passion that started our kitchen.",
        imageAlt: "Restaurant interior",
        content: {
          title: "The ZHURI Way",
          description:
            "At ZHURI, we believe that exceptional pizza is an art form that requires time, patience, and an uncompromising commitment to quality. Our journey begins with the dough.",
        },
        features: {
          dop: {
            title: "D.O.P. Certified",
            description:
              "We source only the finest D.O.P. ingredients directly from Italy. From the sun-ripened San Marzano tomatoes to the creamy Mozzarella di Bufala Campana.",
          },
          hours: {
            title: "48 Hours",
            description: "Slow fermentation process for the perfect crust.",
          },
        },
        values: {
          title: "Our Values",
          sustainability: {
            title: "Sustainability",
            description:
              "We are committed to eco-friendly practices, from sourcing local ingredients to reducing waste in everything we do.",
          },
          quality: {
            title: "Quality",
            description:
              "Every ingredient is carefully selected and every dish crafted to the highest standard, because you deserve nothing less.",
          },
          community: {
            title: "Community",
            description:
              "We are more than a restaurant — we are a gathering place where neighbors become friends and every meal tells a story.",
          },
        },
      },
      contact: {
        title: "Contact Us",
        description:
          "If you have a question about our products or service, or want to make a reservation or place an order, we're here for you.",
        checkboxItems: {
          menu: "Questions about our menu",
          reservations: "Reservations",
          feedback: "Your feedback",
        },
        form: {
          title: "Send us a Message !",
          fullname: "Full Name",
          fullnamePlaceholder: "John Doe",
          mobile: "Mobile Number",
          mobilePlaceholder: "+1 000 000 0000",
          message: "Message",
          messagePlaceholder: "Write your message here...",
          submit: "Send Message",
        },
        details: {
          title: "The Details",
          locationTitle: "Peja",
          locationAddress: "Street Wesley Clark, Pejë",
          phoneTitle: "Phone",
          phoneNumber: "049 359 225",
          emailTitle: "Email",
          emailAddress: "piceriazhuri@gmail.com",
        },
        hours: {
          title: "Service Hours",
          mondaySaturday: "Monday - Saturday",
          mondaySaturdayHours: "06:00 - 22:00",
          sunday: "Sunday",
          sundayHours: "06:30 - 20:00",
        },
      },
      login: {
        welcomeBack: "Welcome Back",
        signInToAccount: "Sign in to your account",
        emailAddress: "Email Address",
        emailPlaceholder: "john@example.com",

        password: "Password",
        passwordPlaceholder: "Your password",
        forgotPassword: "Forgot password?",

        signIn: "Sign In",

        noAccount: "Don't have an account?",
        createOne: "Create one",
      },
      register: {
        title: "Create Account",
        subtitle: "Start your culinary journey today",

        username: "Username",
        usernamePlaceholder: "johndoe",

        emailAddress: "Email Address",
        emailPlaceholder: "john@example.com",

        password: "Password",
        passwordPlaceholder: "Min. 8 characters",

        confirmPassword: "Confirm Password",
        confirmPasswordPlaceholder: "Repeat your password",

        createAccount: "Create My Account",

        alreadyHaveAccount: "Already have an account?",
        signIn: "Sign In",
      },
      myOrders: {
        title: "My Orders",
        subtitle: "Track the status of your orders.",
        empty: "You haven't placed any orders yet.",
        browseMenu: "Browse the menu",
        loadError: "Could not load your orders.",
        guestBanner:
          "You're ordering as a guest. Your orders are saved on this device only.",
        guestBannerLink: "Log in or create an account",
        guestBannerSuffix: "to keep them on your account.",
        order: "Order",
        placedOn: "Placed on",
        items: "Items",
        total: "Total",
        deliveryAddress: "Delivery address",
        payment: "Cash on delivery",
        status: {
          pending: "Pending",
          confirmed: "Confirmed",
          delivered: "Delivered",
          taken: "Picked up",
          cancelled: "Cancelled",
        },
        orderType: {
          delivery: "Delivery",
          takeaway: "Takeaway",
        },
      },
      jobs: {
        title: "Join Our Team",
        subtitle:
          "Open positions at our restaurant. Applying takes a minute — no account needed.",
        empty: "There are no open positions right now. Check back soon!",
        loadError: "Could not load jobs.",
        notFound: "This job could not be found.",
        backToJobs: "All jobs",
        postedOn: "Posted on",
        viewAndApply: "View & apply",
        closed: "This position is closed and no longer accepts applications.",
        description: "Job description",
        salary: {
          label: "Salary",
          perMonth: "€{{amount}} / month",
          negotiable: "Salary by agreement",
        },
        contact: {
          title: "Have questions?",
          text: "For more information, call us at",
        },
        apply: {
          title: "Apply for this job",
          subtitle: "Fill in your details and we will contact you.",
          fullName: "Full name",
          fullNamePlaceholder: "e.g. Arben Krasniqi",
          phone: "Phone number",
          phonePlaceholder: "+383 44 000 000",
          cv: "CV",
          optional: "optional",
          cvHint: "PDF, DOC or DOCX · max 5MB",
          chooseFile: "Choose file",
          noFile: "No file chosen",
          removeFile: "Remove",
          submit: "Send application",
          submitting: "Sending...",
          success: "Your application was sent successfully!",
          successTitle: "Thank you for applying!",
          successText:
            "We received your application and will contact you by phone.",
          error: "Something went wrong!",
          tooMany:
            "You can send at most 5 applications per day. Please try again tomorrow.",
          errors: {
            fullNameMin: "Full name must be at least 2 characters",
            fullNameMax: "Full name is too long",
            phoneInvalid: "Please enter a valid phone number",
            cvSize: "CV must be smaller than 5MB",
            cvType: "CV must be a PDF, DOC or DOCX file",
          },
        },
      },
      checkout: {
        title: "Checkout",
        subtitle: "Complete your order for artisanal heat.",
        orderSuccess: "Order placed successfully!",
        orderError: "Something went wrong!",
        orderType: {
          title: "Order Type",
          delivery: "Delivery",
          takeaway: "Takeaway",
        },
        customer: {
          title: "Your Details",
          name: "Full Name",
          namePlaceholder: "e.g. John Doe",
          nameRequired: "Name is required",
          nameTooShort: "Name must be at least 2 characters",
          phone: "Phone Number",
          phonePlaceholder: "+383 44 000 000",
          phoneRequired: "Phone number is required",
          phoneInvalid: "Enter a valid phone number",
        },
        deliveryAddress: {
          title: "Delivery Address",
          street: "Street Address",
          streetPlaceholder: "e.g. 123 Via Roma",
          streetRequired: "Street address is required",
          city: "City",
          cityPlaceholder: "Milan",
          cityRequired: "City is required",
          phone: "Phone Number",
          phonePlaceholder: "+39 000 000 0000",
          phoneRequired: "Phone number is required",
        },
        payment: {
          title: "Payment Method",
          method: "Cash on Delivery",
          description: "Pay when your pizza arrives",
        },
        summary: {
          title: "Your Order",
          status: "Status: Pending",
          subtotal: "Subtotal",
          deliveryFee: "Delivery Fee",
          total: "Total Price",
          placeOrder: "Place Order",
          placing: "Placing...",
          terms: "By placing this order, you agree to our",
          termsLink: "Terms of Service",
        },
      },
      productSearch: {
        search: "Search Product ...",
      },
      categories: {
        all: "all",
        pizza: "pizza",
        doner: "doner",
        toast: "toast",
        "hot-dog": "hot-dog",
        hamburger: "hamburger",
        bread: "bread",
        sandwich: "sandwich",
        salad: "salad",
      },
      addToCartModal: {
        extraRequest: "Additional Request",
        extraRequestPlaceholder:
          "Tell us your preferences (e.g., no mustard)...",
        quantity: "Quantity",
        close: "Close",
      },
      products: {
        items: {
          "69b4215d32cd702331dd4b3f": "Chicken Cheese Burger",
          "69b41c5832cd702331dd4ade": "Burger Onion",
          "69b550ec296a99462ad28c72": "Doner on Plate",
          "69b550cc296a99462ad28c6d": "Doner in Bread",
          "69b55000296a99462ad28c5e": "Calzone",
          "69b54fac296a99462ad28c58": "Tuna Pizza",
          "69b54f86296a99462ad28c51": "Vegetarian Pizza",
          "69b54e95296a99462ad28c4c": "hot-dog",
          "69b54e84296a99462ad28c43": "toast",
          "69b54e45296a99462ad28c35": "Margherita Pizza",
          "69b54e27296a99462ad28c30": "Pepperoni Pizza",
          "69b54dd1296a99462ad28c2b": "Doner",
        },
        addToCart: "Add to cart",
      },
      cart: {
        heading: "Your Order",
        noProducts: "No products in cart !",
        minimum: "Minimum order 5 euros",
      },
      footer: {
        description:
          "Fresh flavors, quality ingredients, and warm hospitality — your neighborhood spot for pizza, doner, and more.",
        menu: "Menu",
        contact: "Contact",
        followUs: "Follow Us",
        rights: "All rights reserved.",
      },
    },
  },
  sq: {
    translation: {
      topbar: {
        heading: "shije, cilesi",
      },
      nav: {
        home: "Kryefaqja",
        about: "Rreth Nesh",
        cart: "Shporta",
        jobs: "Punë",
        contact: "Kontakt",
        myOrders: "Porositë e mia",
      },
      dropdown: {
        welcome: "Mirë se vini",
        profile: "Profili",
        myOrders: "Porositë e mia",
        admin: "Admin",
        logout: "Dilni",
      },
      auth: {
        login: "Hyrje",
        register: "Regjistrohu",
        logoutFailed: "Dalja dështoi",
      },
      banner: {
        heading: "Ushqim i Mirë. Humor i Mirë.",
        description:
          "Shijoni pjata të përgatitura të freskëta me përbërës cilësorë dhe kujdes të veçantë. Qoftë për një vakt të shpejtë apo për një darkë të qetë, jemi këtu për t’ju ofruar ushqim që bashkon njerëzit.",
      },
      about: {
        storyButton: "Historia Jonë",
        title: "Shija e Traditës",
        description:
          "Prej vitesh shërbejmë komunitetin tonë me receta të transmetuara brez pas brezi. Çdo pjatë përgatitet me përbërës të freskët dhe të njëjtin pasion që nisi kuzhinën tonë.",
        imageAlt: "Ambienti i restorantit",
        content: {
          title: "Mënyra ZHURI",
          description:
            "Tek ZHURI, besojmë se pica e jashtëzakonshme është një formë arti që kërkon kohë, durim dhe një përkushtim të palëkundur ndaj cilësisë. Udhëtimi ynë fillon me brumin.",
        },
        features: {
          dop: {
            title: "I Certifikuar D.O.P.",
            description:
              "Përdorim vetëm përbërësit më të mirë D.O.P. direkt nga Italia. Nga domatet San Marzano të pjekura në diell deri te Mozzarella di Bufala Campana kremoze.",
          },
          hours: {
            title: "48 Orë",
            description:
              "Procesi i fermentimit të ngadaltë për koren e përsosur.",
          },
        },
        values: {
          title: "Vlerat Tona",
          sustainability: {
            title: "Qëndrueshmëria",
            description:
              "Jemi të përkushtuar ndaj praktikave miqësore me mjedisin, nga burimet lokale deri te reduktimi i mbetjeve në gjithçka që bëjmë.",
          },
          quality: {
            title: "Cilësia",
            description:
              "Çdo përbërës zgjidhet me kujdes dhe çdo pjatë përgatitet sipas standardit më të lartë, sepse ju meritoni më të mirën.",
          },
          community: {
            title: "Komuniteti",
            description:
              "Ne jemi më shumë se një restorant — jemi një vend takimi ku fqinjët bëhen miq dhe çdo vakt tregon një histori.",
          },
        },
      },
      contact: {
        title: "Na Kontaktoni",
        description:
          "Nëse keni ndonjë pyetje rreth produkteve, shërbimit apo doni të bëni rezervim ose të porosisni, jemi këtu për ju.",
        checkboxItems: {
          menu: "Pyetje rreth menusë",
          reservations: "Rezervime",
          feedback: "Vlerësimi (feedback) juaj",
        },
        form: {
          title: "Na dërgoni nje mesazh !",
          fullname: "Emri i Plotë",
          fullnamePlaceholder: "Agim Berisha",
          mobile: "Numri i Telefonit",
          mobilePlaceholder: "+383 00 000 000",
          message: "Mesazhi",
          messagePlaceholder: "Shkruani mesazhin tuaj këtu...",
          submit: "Dërgo Mesazhin",
        },
        details: {
          title: "Detajet",
          locationTitle: "Pejë",
          locationAddress: "Rruga Wesley Clark, Pejë",
          phoneTitle: "Telefoni",
          phoneNumber: "049 359 225",
          emailTitle: "Email",
          emailAddress: "piceriazhuri@gmail.com",
        },
        hours: {
          title: "Orari i punës",
          mondaySaturday: "E Hënë - E Shtunë",
          mondaySaturdayHours: "06:00 - 22:00",
          sunday: "E Diel",
          sundayHours: "06:30 - 20:00",
        },
      },
      login: {
        welcomeBack: "Mirë se u rikthyet",
        signInToAccount: "Hyni në llogarinë tuaj",
        emailAddress: "Adresa e Email-it",
        emailPlaceholder: "shembull@domain.com",

        password: "Fjalëkalimi",
        passwordPlaceholder: "Fjalëkalimi juaj",
        forgotPassword: "Keni harruar fjalëkalimin?",

        signIn: "Kyçu",

        noAccount: "Nuk keni llogari?",
        createOne: "Krijo një",
      },
      register: {
        title: "Krijo Llogari",
        subtitle: "Nis udhëtimin tuaj kulinar sot",

        username: "Emri i Përdoruesit",
        usernamePlaceholder: "agimberisha",

        emailAddress: "Adresa e Email-it",
        emailPlaceholder: "shembull@domain.com",

        password: "Fjalëkalimi",
        passwordPlaceholder: "Minimumi 8 karaktere",

        confirmPassword: "Konfirmo Fjalëkalimin",
        confirmPasswordPlaceholder: "Përsërit fjalëkalimin",

        createAccount: "Krijo Llogarinë Time",

        alreadyHaveAccount: "Keni tashmë një llogari?",
        signIn: "Kyçu",
      },
      myOrders: {
        title: "Porositë e mia",
        subtitle: "Ndiq statusin e porosive të tua.",
        empty: "Nuk ke bërë ende asnjë porosi.",
        browseMenu: "Shiko menunë",
        loadError: "Porositë nuk u ngarkuan.",
        guestBanner:
          "Po porosit si mysafir. Porositë ruhen vetëm në këtë pajisje.",
        guestBannerLink: "Kyçu ose krijo një llogari",
        guestBannerSuffix: "për t'i ruajtur në llogarinë tënde.",
        order: "Porosia",
        placedOn: "Bërë më",
        items: "Artikujt",
        total: "Totali",
        deliveryAddress: "Adresa e dërgesës",
        payment: "Pagesë me para në dorë",
        status: {
          pending: "Në pritje",
          confirmed: "E konfirmuar",
          delivered: "E dërguar",
          taken: "E marrë",
          cancelled: "E anuluar",
        },
        orderType: {
          delivery: "Dërgesë",
          takeaway: "Me vete",
        },
      },
      jobs: {
        title: "Bashkohu me ekipin tonë",
        subtitle:
          "Pozitat e hapura në restorantin tonë. Aplikimi zgjat një minutë — pa nevojë për llogari.",
        empty: "Për momentin nuk ka pozita të hapura. Kontrollo së shpejti!",
        loadError: "Punët nuk u ngarkuan.",
        notFound: "Kjo punë nuk u gjet.",
        backToJobs: "Të gjitha punët",
        postedOn: "Publikuar më",
        viewAndApply: "Shiko & apliko",
        closed: "Kjo pozitë është mbyllur dhe nuk pranon më aplikime.",
        description: "Përshkrimi i punës",
        salary: {
          label: "Paga",
          perMonth: "€{{amount}} / muaj",
          negotiable: "Paga me marrëveshje",
        },
        contact: {
          title: "Keni pyetje?",
          text: "Për më shumë informata, na telefononi në",
        },
        apply: {
          title: "Apliko për këtë punë",
          subtitle: "Plotëso të dhënat dhe ne do të të kontaktojmë.",
          fullName: "Emri i plotë",
          fullNamePlaceholder: "p.sh. Arben Krasniqi",
          phone: "Numri i telefonit",
          phonePlaceholder: "+383 44 000 000",
          cv: "CV",
          optional: "opsionale",
          cvHint: "PDF, DOC ose DOCX · maks. 5MB",
          chooseFile: "Zgjidh skedarin",
          noFile: "Asnjë skedar i zgjedhur",
          removeFile: "Hiqe",
          submit: "Dërgo aplikimin",
          submitting: "Duke dërguar...",
          success: "Aplikimi juaj u dërgua me sukses!",
          successTitle: "Faleminderit që aplikuat!",
          successText:
            "E morëm aplikimin tuaj dhe do t'ju kontaktojmë me telefon.",
          error: "Diçka shkoi gabim!",
          tooMany:
            "Mund të dërgoni së shumti 5 aplikime në ditë. Ju lutem provoni përsëri nesër.",
          errors: {
            fullNameMin: "Emri i plotë duhet të ketë së paku 2 karaktere",
            fullNameMax: "Emri i plotë është shumë i gjatë",
            phoneInvalid: "Shkruani një numër telefoni të vlefshëm",
            cvSize: "CV duhet të jetë më e vogël se 5MB",
            cvType: "CV duhet të jetë skedar PDF, DOC ose DOCX",
          },
        },
      },
      checkout: {
        title: "Porosia",
        subtitle: "Përfundo porosinë tënde.",
        orderSuccess: "Porosia u vendos me sukses!",
        orderError: "Diçka shkoi gabim!",
        orderType: {
          title: "Lloji i Porosisë",
          delivery: "Dërgim",
          takeaway: "Merre Vetë",
        },
        customer: {
          title: "Të Dhënat e Tua",
          name: "Emri i Plotë",
          namePlaceholder: "p.sh. Arben Krasniqi",
          nameRequired: "Emri është i detyrueshëm",
          nameTooShort: "Emri duhet të ketë të paktën 2 shkronja",
          phone: "Numri i Telefonit",
          phonePlaceholder: "+383 44 000 000",
          phoneRequired: "Numri i telefonit është i detyrueshëm",
          phoneInvalid: "Shkruaj një numër telefoni të vlefshëm",
        },
        deliveryAddress: {
          title: "Adresa e Dërgimit",
          street: "Rruga",
          streetPlaceholder: "p.sh. Rruga Fehmi Agani",
          streetRequired: "Rruga është e detyrueshme",
          city: "Qyteti",
          cityPlaceholder: "Prishtinë",
          cityRequired: "Qyteti është i detyrueshëm",
          phone: "Numri i Telefonit",
          phonePlaceholder: "+383 00 000 000",
          phoneRequired: "Numri i telefonit është i detyrueshëm",
        },
        payment: {
          title: "Mënyra e Pagesës",
          method: "Para në Dorë",
          description: "Paguaj kur të mbërrijë pica",
        },
        summary: {
          title: "Porosia Juaj",
          status: "Statusi: Në Pritje",
          subtotal: "Nëntotali",
          deliveryFee: "Tarifa e Dërgimit",
          total: "Çmimi Total",
          placeOrder: "Vendos Porosinë",
          placing: "Duke vendosur...",
          terms: "Duke vendosur këtë porosi, pranoni",
          termsLink: "Kushtet e Shërbimit",
        },
      },
      productSearch: {
        search: "Kërko produktin...",
      },
      categories: {
        all: "të gjitha",
        pizza: "pica",
        doner: "doner",
        toast: "tost",
        "hot-dog": "hot-dog",
        hamburger: "hamburger",
        bread: "samun",
        sandwich: "sanduiç",
        salad: "sallatë",
      },
      addToCartModal: {
        extraRequest: "Kërkesa Shtesë",
        extraRequestPlaceholder:
          "Na tregoni preferencat tuaja (p.sh., pa musterd)...",
        quantity: "Sasia",
        close: "Mbyll",
      },
      products: {
        items: {
          "69b4215d32cd702331dd4b3f": "Burger pule me djath",
          "69b41c5832cd702331dd4ade": "Burger me kep",
          "69b550ec296a99462ad28c72": "Doner në Pjatë",
          "69b550cc296a99462ad28c6d": "Doner në Bukë",
          "69b55000296a99462ad28c5e": "Kalzone",
          "69b54fac296a99462ad28c58": "Pizza Tuna",
          "69b54f86296a99462ad28c51": "Pizza Vegjetariane",
          "69b54e95296a99462ad28c4c": "Hot-dog",
          "69b54e84296a99462ad28c43": "Tost",
          "69b54e45296a99462ad28c35": "Pizza Margherita",
          "69b54e27296a99462ad28c30": "Pizza Peperoni",
          "69b54dd1296a99462ad28c2b": "Doner",
        },
        addToCart: "Shto në shportë",
      },
      cart: {
        heading: "Porosia juaj",
        noProducts: "Ska Produkte në Shportë",
        minimum: "Porosia minimale 5 euro",
      },
      footer: {
        description:
          "Shije të freskëta, përbërës cilësorë dhe mikpritje e ngrohtë — vendi juaj i preferuar për pica, doner dhe më shumë.",
        menu: "Menu",
        contact: "Kontakt",
        followUs: "Na Ndiqni",
        rights: "Të gjitha të drejtat e rezervuara.",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "sq",
  fallbackLng: "sq",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
