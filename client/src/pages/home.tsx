import { motion, Variants } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import VintageButton from "@/components/ui/VintageButton";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import heroBg from "@assets/generated_images/vintage_postcard_style_hill_country_landscape.png";
import logo from "@assets/HSM_1765151033540.png";

// Newsletter Form Schema
const newsletterSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
});

export default function Home() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof newsletterSchema>>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(data: z.infer<typeof newsletterSchema>) {
    toast({
      title: "Welcome to the Homestead.",
      description: "You've been added to our list. We'll be in touch soon.",
    });
    form.reset();
  }

  const fadeIn: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-tex-cream font-body text-tex-oak selection:bg-tex-clay selection:text-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="San Marcos Hill Country" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-tex-oak/30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-tex-cream" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center pt-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="mb-8"
          >
            <img 
              src={logo} 
              alt="Crest" 
              className="w-32 h-32 md:w-48 md:h-48 mx-auto drop-shadow-2xl"
            />
          </motion.div>
          
          <motion.h1 
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="font-heading-western text-5xl md:text-8xl lg:text-9xl text-tex-cream mb-4 text-shadow"
          >
            HOMESTEAD
          </motion.h1>
          
          <motion.p 
            initial="hidden"
            animate="visible"
            variants={{...fadeIn, visible: { ...fadeIn.visible as any, transition: { delay: 0.3 } }}}
            className="font-heading-main text-2xl md:text-4xl text-tex-dawn tracking-widest uppercase mb-12 text-shadow-sm"
          >
            San Marcos, Texas
          </motion.p>
          
          <motion.div
             initial="hidden"
            animate="visible"
            variants={{...fadeIn, visible: { ...fadeIn.visible as any, transition: { delay: 0.6 } }}}
          >
             <p className="font-heading-slab text-xl md:text-2xl text-white mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              Where Texas Roots Meet Forward Living
            </p>
            <VintageButton 
              size="lg" 
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Discover Homestead
            </VintageButton>
          </motion.div>
        </div>
      </section>

      {/* About / Vision Section */}
      <section id="about" className="py-24 bg-tex-cream relative">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="w-24 h-1 bg-tex-clay mx-auto mb-12" />
          <h2 className="font-heading-main text-5xl md:text-7xl text-tex-oak mb-8">A New Kind of Homestead</h2>
          <div className="prose prose-xl mx-auto font-body text-tex-oak/80 leading-relaxed">
            <p className="mb-6">
              73 acres in the San Marcos Hill Country, we're building a community 
              that honors Texas heritage while embracing modern rural living.
            </p>
            <p className="mb-6 font-bold text-tex-clay italic text-2xl">
              Not a subdivision. Not a resort. A homestead.
            </p>
            <p>
              Where neighbors know each other, land is shared, and life is lived deliberately.
              Traditional homes and tiny houses. Working agriculture and gathering spaces. 
              The freedom to put down roots without selling your soul to a mortgage.
            </p>
            <p className="mt-8 font-heading-western text-3xl text-tex-oak">This is Texas, evolved.</p>
          </div>
        </div>
        <div className="absolute left-0 bottom-0 w-full h-32 bg-gradient-to-t from-tex-stone/20 to-transparent pointer-events-none" />
      </section>

      {/* The Land */}
      <section id="land" className="py-24 bg-tex-stone/20 border-y-4 border-double border-tex-oak/10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="absolute inset-0 border-4 border-tex-clay translate-x-4 translate-y-4" />
              <img 
                src={heroBg} 
                alt="The Land" 
                className="relative z-10 w-full h-[500px] object-cover grayscale sepia-[0.3] contrast-125"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="font-heading-western text-4xl md:text-5xl text-tex-oak mb-6">73 Acres in the Heart of Hill Country</h2>
              <div className="space-y-6 text-lg">
                <p>
                  Between Austin and San Antonio, along the historic corridor, 
                  sits land that's always been special. Springs, oaks, rolling 
                  terrain, and enough space to breathe.
                </p>
                
                <ul className="space-y-4 mt-8 font-heading-main text-xl text-tex-oak/90">
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-tex-clay rounded-full" /> 30 minutes to Austin
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-tex-clay rounded-full" /> 45 minutes to San Antonio
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-tex-clay rounded-full" /> 10 minutes to San Marcos springs
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-tex-clay rounded-full" /> Pure Hill Country character
                  </li>
                </ul>

                <p className="mt-8 italic text-tex-clay font-bold">
                  The land will support goats, chickens, gardens, and greenhouses. 
                  Agricultural opportunities are baked into the model, offering a connection to the land for every resident.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Living at Homestead */}
      <section id="living" className="py-24 bg-tex-oak text-tex-cream">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading-main text-6xl md:text-7xl text-tex-dawn mb-4">Living at Homestead</h2>
            <p className="font-heading-slab text-xl text-tex-stone/80">How We're Building</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Traditional Home Sites",
                desc: "1-acre lots for those seeking more space. A safe place to build your legacy.",
                icon: "🏡"
              },
              {
                title: "Tiny Home Community",
                desc: "Affordable, efficient living. Own your home, lease the land. Freedom without the heavy mortgage.",
                icon: "🏚️"
              },
              {
                title: "Agricultural Roots",
                desc: "Chickens, goats, gardens, greenhouses. A wholesome environment where food comes from the earth.",
                icon: "🌾"
              },
              {
                title: "Community Spaces",
                desc: "Event lawn, stage, farmstand. A neighborhood designed for connection and safety.",
                icon: "🔥"
              }
            ].map((item, i) => (
              <div key={i} className="bg-tex-cream/5 border border-tex-cream/10 p-8 hover:bg-tex-cream/10 transition-colors group">
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                <h3 className="font-heading-western text-2xl text-tex-clay mb-4 min-h-[64px]">{item.title}</h3>
                <p className="text-tex-stone/80 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community & Culture */}
      <section id="community" className="py-24 bg-tex-cream relative overflow-hidden">
        {/* Decorative Texture */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-tex-sage/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-tex-clay/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="container mx-auto px-4 max-w-5xl">
          <div className="border-4 border-tex-oak p-8 md:p-16 relative bg-tex-cream">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-tex-cream px-8">
              <h2 className="font-heading-western text-4xl md:text-5xl text-tex-oak">Rooted & Real</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-12 mt-8">
              <div>
                <p className="text-xl leading-relaxed mb-6 font-bold text-tex-oak/80">
                  We're building a safe, wholesome community where:
                </p>
                <ul className="space-y-4 text-lg text-tex-oak/70">
                  <li className="flex gap-3">
                    <span className="text-tex-clay font-bold">•</span>
                    Sunday afternoons mean gathering eggs and tending gardens
                  </li>
                  <li className="flex gap-3">
                    <span className="text-tex-clay font-bold">•</span>
                    Friday nights are around the fire pit with neighbors
                  </li>
                  <li className="flex gap-3">
                    <span className="text-tex-clay font-bold">•</span>
                    Your kids know where food comes from
                  </li>
                  <li className="flex gap-3">
                    <span className="text-tex-clay font-bold">•</span>
                    Safety and affordability are the foundation
                  </li>
                </ul>
              </div>
              <div className="flex flex-col justify-center border-l-2 border-tex-oak/10 pl-8 md:pl-12">
                <p className="font-heading-main text-3xl md:text-4xl text-tex-clay mb-2">No HOA micromanaging.</p>
                <p className="font-heading-main text-3xl md:text-4xl text-tex-clay mb-2">Affordable living.</p>
                <p className="font-heading-main text-3xl md:text-4xl text-tex-clay mb-8">Wholesome values.</p>
                <p className="text-xl font-bold italic text-tex-oak">
                  Just good people, good land, and a commitment to doing this right.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section id="contact" className="py-24 bg-tex-sage/10">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <h2 className="font-heading-main text-6xl text-tex-oak mb-6">Interested?</h2>
          <p className="text-xl mb-12 text-tex-oak/80">
            Whether you're looking to call Homestead home or just want 
            to learn more about what we're building, we'd love to hear 
            from you.
          </p>

          <div className="bg-white p-8 border-2 border-tex-oak/10 shadow-lg mb-12">
            <h3 className="font-heading-western text-2xl text-tex-clay mb-6">Stay Updated</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input 
                          placeholder="Enter your email address..." 
                          {...field} 
                          className="bg-tex-cream border-tex-oak/20 h-12 text-lg font-body"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <VintageButton type="submit" className="w-full">
                  Join the Newsletter
                </VintageButton>
              </form>
            </Form>
          </div>

          <div className="flex flex-col md:flex-row justify-center gap-8 font-heading-main text-xl text-tex-oak">
            <a href="mailto:John@homesteadSMTX.com" className="hover:text-tex-clay transition-colors">
              John@homesteadSMTX.com
            </a>
            <span className="hidden md:inline text-tex-oak/30">•</span>
            <a href="tel:8302558733" className="hover:text-tex-clay transition-colors">
              830-255-8733
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
