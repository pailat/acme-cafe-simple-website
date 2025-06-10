import Image from "next/image";
import React from "react";

export default function Home() {
  // Configuración de Stripe - reemplaza con tus propias credenciales
  const stripePricingTableId = process.env.NEXT_PUBLIC_STRIPE_PRICING_TABLE_ID || "";
  const stripePublishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "";
  
  // Para desarrollo/demo, usar credenciales de prueba si no hay variables de entorno
  const defaultPricingTableId = "prctbl_1RYJALRugRGNpdEAtSg5c1p9";
  const defaultPublishableKey = "pk_test_51RYHfTRugRGNpdEAbyDSeTdlFwxN84SVdMWqZ97SEyTET2Q53pQmS8cebYGydQhUd6ykwk7nq2u2GUeXWmxa3TKq00ccant9B6";
  
  const finalPricingTableId = stripePricingTableId || defaultPricingTableId;
  const finalPublishableKey = stripePublishableKey || defaultPublishableKey;
  
  const hasStripeConfig = stripePricingTableId && stripePublishableKey;
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-coffee-light/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-coffee-dark">☕ Acme Cafes</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#planes" className="text-coffee-dark hover:text-coffee-brown transition-colors">Planes</a>
              <a href="#como-funciona" className="text-coffee-dark hover:text-coffee-brown transition-colors">Cómo funciona</a>
              <a href="#faq" className="text-coffee-dark hover:text-coffee-brown transition-colors">FAQ</a>
            </nav>
            <div className="flex items-center space-x-4">
              <button className="text-coffee-dark hover:text-coffee-brown transition-colors">Iniciar Sesión</button>
              <button className="bg-coffee-brown text-white px-4 py-2 rounded-lg hover:bg-coffee-dark transition-colors">
                Registrarse
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full bg-coffee-brown flex items-center justify-center text-white text-sm font-semibold">LM</div>
                <div className="w-10 h-10 rounded-full bg-accent-green flex items-center justify-center text-white text-sm font-semibold">RS</div>
                <div className="w-10 h-10 rounded-full bg-coffee-dark flex items-center justify-center text-white text-sm font-semibold">CL</div>
                <div className="w-10 h-10 rounded-full bg-coffee-light flex items-center justify-center text-white text-sm font-semibold">AR</div>
              </div>
            </div>
            <p className="text-coffee-brown font-medium mb-4">Más de 2,500 cafeteros felices</p>
            
            <h1 className="text-5xl md:text-6xl font-bold text-coffee-dark mb-6">
              El mejor café de especialidad,{" "}
              <span className="text-coffee-brown">directo a tu puerta</span>
            </h1>
            
            <p className="text-xl text-coffee-dark/80 mb-8 max-w-3xl mx-auto">
              Descubre granos de café excepcionales seleccionados por expertos, tostados a la perfección y entregados frescos cada mes.{" "}
              <strong>Comienza tu prueba gratuita hoy.</strong>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-coffee-brown text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-coffee-dark transition-colors">
                Comenzar Prueba Gratuita
              </button>
              <button className="border-2 border-coffee-brown text-coffee-brown px-8 py-4 rounded-lg text-lg font-semibold hover:bg-coffee-brown hover:text-white transition-colors">
                Ver cómo funciona
              </button>
            </div>
            
            <div className="flex justify-center items-center gap-8 mt-12 text-coffee-dark/70">
              <div className="flex items-center gap-2">
                <span className="text-accent-green">✓</span>
                <span>Garantía de satisfacción</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-accent-green">✓</span>
                <span>Envío gratis</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-accent-green">✓</span>
                <span>Cancela cuando quieras</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Por qué elegir Acme Cafes? */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-coffee-dark mb-4">¿Por qué elegir Acme Cafes?</h2>
            <p className="text-xl text-coffee-dark/80 max-w-3xl mx-auto">
              No somos solo otra suscripción de café. Somos tu conexión directa con los mejores granos del mundo.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-coffee-brown/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⭐</span>
              </div>
              <h3 className="text-xl font-bold text-coffee-dark mb-3">Calidad Premium</h3>
              <p className="text-coffee-dark/70">
                Granos 100% arábica de origen único, puntuados por encima de 85 puntos por expertos catadores.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-coffee-brown/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-bold text-coffee-dark mb-3">Comercio Directo</h3>
              <p className="text-coffee-dark/70">
                Trabajamos directamente con productores, asegurando precios justos y relaciones a largo plazo.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-coffee-brown/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔥</span>
              </div>
              <h3 className="text-xl font-bold text-coffee-dark mb-3">Tostado Fresco</h3>
              <p className="text-coffee-dark/70">
                Tostamos semanalmente en pequeños lotes y enviamos dentro de 48 horas post-tostado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Cómo Funciona? */}
      <section id="como-funciona" className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-coffee-dark mb-4">¿Cómo Funciona?</h2>
            <p className="text-xl text-coffee-dark/80">Tu café perfecto en 3 simples pasos</p>
            <p className="text-coffee-dark/70 mt-2">
              Hemos diseñado la experiencia más simple para que disfrutes del mejor café sin complicaciones.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-coffee-brown text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-xl font-bold text-coffee-dark mb-3">Elige tu plan</h3>
              <p className="text-coffee-dark/70">
                Selecciona la suscripción que mejor se adapte a tu consumo de café. Siempre puedes cambiar después.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-coffee-brown text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-xl font-bold text-coffee-dark mb-3">Nosotros seleccionamos</h3>
              <p className="text-coffee-dark/70">
                Nuestros expertos catadores eligen los mejores granos de la temporada y los tuestan especialmente para ti.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-coffee-brown text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-xl font-bold text-coffee-dark mb-3">Disfruta en casa</h3>
              <p className="text-coffee-dark/70">
                Recibe tu café fresco cada mes en tu puerta, con guías de preparación para la experiencia perfecta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Planes - Stripe Pricing Table */}
      <section id="planes" className="py-24 bg-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-cream/30 to-transparent pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-coffee-light/5 rounded-full -translate-y-48 translate-x-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-green/5 rounded-full translate-y-32 -translate-x-32"></div>
        
        <div className="relative max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-coffee-brown/10 text-coffee-brown px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span>💰</span>
              <span>Planes de Suscripción</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-coffee-dark mb-6">
              Nuestros <span className="text-coffee-brown">Planes</span>
            </h2>
            <p className="text-xl md:text-2xl text-coffee-dark/80 mb-4 max-w-3xl mx-auto">
              Encuentra la suscripción perfecta para ti
            </p>
            <p className="text-lg text-coffee-dark/70 max-w-2xl mx-auto">
              Planes simples y transparentes. Comienza tu prueba gratuita y cancela en cualquier momento.
            </p>
          </div>
          
          {/* Oferta especial mejorada */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="bg-gradient-to-r from-accent-green/10 via-accent-green/5 to-accent-green/10 border border-accent-green/30 rounded-2xl p-8 text-center shadow-lg backdrop-blur-sm">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="text-3xl animate-pulse">✨</span>
                <h3 className="text-2xl md:text-3xl font-bold text-accent-green">¡Oferta Especial!</h3>
                <span className="text-3xl animate-pulse">✨</span>
              </div>
              <div className="space-y-3">
                <p className="text-xl md:text-2xl font-bold text-coffee-dark">
                  Primer mes <span className="text-accent-green">GRATIS</span>
                </p>
                <p className="text-lg text-coffee-dark/80">
                  + <strong>Envío gratis por 3 meses</strong> en cualquier plan
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
                  <div className="bg-red-500/10 text-red-600 px-4 py-2 rounded-lg text-sm font-medium">
                    🔥 Válido hasta fin de mes
                  </div>
                  <div className="text-coffee-dark/60 text-sm">
                    Solo para nuevos usuarios
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contenedor de la tabla de precios mejorado */}
          <div className="w-full">
            {/* Wrapper para centrar y dar espacio completo */}
            <div className="pricing-table-container w-full max-w-none">
              <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-4 md:p-8 shadow-2xl border border-coffee-light/20">
                {hasStripeConfig ? (
                  // Tabla de precios de Stripe configurada
                  React.createElement('stripe-pricing-table', {
                    'pricing-table-id': finalPricingTableId,
                    'publishable-key': finalPublishableKey
                  } as any)
                ) : (
                  // Mensaje cuando no hay configuración de Stripe
                  <div className="text-center py-16 px-8">
                    <div className="max-w-2xl mx-auto">
                      <div className="w-20 h-20 bg-coffee-brown/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-3xl">⚙️</span>
                      </div>
                      <h3 className="text-2xl font-bold text-coffee-dark mb-4">
                        Configuración de Stripe Requerida
                      </h3>
                      <p className="text-lg text-coffee-dark/80 mb-6">
                        Para mostrar tu tabla de precios personalizada, configura tus credenciales de Stripe en las variables de entorno.
                      </p>
                      
                      <div className="bg-coffee-brown/5 border border-coffee-brown/20 rounded-xl p-6 text-left mb-6">
                        <h4 className="font-bold text-coffee-dark mb-3">Variables de entorno requeridas:</h4>
                        <div className="space-y-2 font-mono text-sm">
                          <div className="bg-gray-100 px-3 py-2 rounded">
                            <span className="text-coffee-brown">NEXT_PUBLIC_STRIPE_PRICING_TABLE_ID</span>=tu_pricing_table_id
                          </div>
                          <div className="bg-gray-100 px-3 py-2 rounded">
                            <span className="text-coffee-brown">NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</span>=pk_live_...
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-sm text-coffee-dark/60 mb-6">
                        <p className="mb-2">
                          <strong>Cómo configurar:</strong>
                        </p>
                        <ol className="text-left space-y-1 max-w-lg mx-auto">
                          <li>1. Ve a tu <a href="https://dashboard.stripe.com/pricing-tables" target="_blank" rel="noopener noreferrer" className="text-coffee-brown hover:underline">Dashboard de Stripe</a></li>
                          <li>2. Crea o selecciona tu tabla de precios</li>
                          <li>3. Copia el ID de la tabla y tu clave pública</li>
                          <li>4. Agrégalas a tu archivo <code className="bg-gray-100 px-1 rounded">.env.local</code></li>
                        </ol>
                      </div>
                      
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <p className="text-sm text-yellow-800">
                          <strong>Nota:</strong> Actualmente usando credenciales de demo. 
                          Los pagos no serán procesados realmente.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Sección de garantías y beneficios */}
          <div className="max-w-4xl mx-auto mt-16 mb-12">
            <div className="grid sm:grid-cols-3 gap-6 text-center">
              <div className="p-4">
                <div className="w-12 h-12 bg-accent-green/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-accent-green text-xl">✓</span>
                </div>
                <h4 className="font-bold text-coffee-dark mb-2">Garantía de Satisfacción</h4>
                <p className="text-sm text-coffee-dark/70">100% de reembolso si no estás satisfecho</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 bg-accent-green/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-accent-green text-xl">🚚</span>
                </div>
                <h4 className="font-bold text-coffee-dark mb-2">Envío Gratuito</h4>
                <p className="text-sm text-coffee-dark/70">En todos los pedidos, sin mínimo</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 bg-accent-green/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-accent-green text-xl">🔄</span>
                </div>
                <h4 className="font-bold text-coffee-dark mb-2">Flexibilidad Total</h4>
                <p className="text-sm text-coffee-dark/70">Pausa, cambia o cancela cuando quieras</p>
              </div>
            </div>
          </div>
          
          {/* CTA empresarial mejorado */}
          <div className="text-center">
            <div className="bg-coffee-brown/5 border border-coffee-brown/20 rounded-2xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-coffee-dark mb-4">¿Necesitas algo más grande?</h3>
              <p className="text-coffee-dark/70 mb-6 leading-relaxed">
                Planes empresariales con descuentos por volumen, facturación personalizada y gestión dedicada de cuenta.
              </p>
              <button className="bg-coffee-brown text-white px-8 py-4 rounded-xl font-semibold hover:bg-coffee-dark transition-all duration-300 transform hover:scale-105 shadow-lg">
                Ver Todos los Planes
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-coffee-dark mb-4">Preguntas Frecuentes</h2>
            <p className="text-xl text-coffee-dark/80">Todo lo que necesitas saber sobre Acme Cafes</p>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-bold text-coffee-dark mb-3">
                ¿Puedo cancelar mi suscripción en cualquier momento?
              </h3>
              <p className="text-coffee-dark/70">
                Sí, puedes cancelar tu suscripción en cualquier momento sin penalizaciones. Solo accede a tu cuenta y cancela con un clic.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-bold text-coffee-dark mb-3">
                ¿Cómo funciona el período de prueba gratuito?
              </h3>
              <p className="text-coffee-dark/70">
                Tu período de prueba comienza cuando te suscribes. Durante este tiempo, recibes tu primer envío gratis y puedes explorar todos los beneficios sin costo.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-bold text-coffee-dark mb-3">
                ¿De dónde viene el café?
              </h3>
              <p className="text-coffee-dark/70">
                Trabajamos directamente con productores de café de especialidad de Colombia, Guatemala, Costa Rica y Etiopía, asegurando comercio justo y máxima calidad.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-bold text-coffee-dark mb-3">
                ¿Con qué frecuencia recibo mis envíos?
              </h3>
              <p className="text-coffee-dark/70">
                Los envíos se realizan cada 30 días. Puedes pausar, adelantar o retrasar tu próximo envío en cualquier momento desde tu cuenta.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-bold text-coffee-dark mb-3">
                ¿Qué pasa si no me gusta el café?
              </h3>
              <p className="text-coffee-dark/70">
                Ofrecemos garantía de satisfacción del 100%. Si no estás completamente satisfecho, te devolvemos tu dinero sin preguntas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 coffee-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">¿Listo para el mejor café de tu vida?</h2>
          <p className="text-xl mb-8 text-white/90">
            Únete a miles de amantes del café que ya disfrutan de granos excepcionales cada día. Comienza tu prueba gratuita hoy.
          </p>
          <button className="bg-white text-coffee-brown px-8 py-4 rounded-lg text-lg font-semibold hover:bg-cream transition-colors">
            Comenzar Prueba Gratuita
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-coffee-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">☕ Acme Cafes</h3>
              <p className="text-white/80 mb-6 max-w-md">
                Conectamos a los amantes del café con los mejores granos del mundo, apoyando a productores locales y ofreciendo una experiencia excepcional.
              </p>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-accent-green">✓</span>
                  <span>Garantía de satisfacción</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent-green">✓</span>
                  <span>Envío gratis</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Compañía</h4>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">Acerca de</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Carreras</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Soporte</h4>
              <ul className="space-y-2 text-white/80">
                <li><a href="#" className="hover:text-white transition-colors">Centro de Ayuda</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Envíos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Devoluciones</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidad</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/60 text-sm">
              © 2024 Acme Cafes. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-sm text-white/60 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Términos de Servicio</a>
              <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
            </div>
          </div>
          
          {/* Demo Notice */}
          <div className="mt-8 p-4 bg-white/10 rounded-lg text-center">
            <h4 className="font-bold mb-2">SaaS Starter</h4>
            <p className="text-sm text-white/80 mb-2">
              Este sitio es una demo de Stripe Billing para suscripciones
            </p>
            <p className="text-sm text-white/60">
              Acme Cafes no es un producto real.
            </p>
            <a href="#" className="text-sm text-white/80 hover:text-white transition-colors underline">
              Ver documentación
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
