# index.css
sed -i 's/bg-brand-charcoal text-white/bg-white text-brand-charcoal/g' src/index.css

# App.tsx
sed -i 's/bg-brand-charcoal/bg-white/g' src/App.tsx

# PropertySearch.tsx
sed -i 's/bg-brand-charcoal border border-brand-gold\/20 shadow-2xl/bg-white border border-gray-200 shadow-xl/g' src/components/PropertySearch.tsx
sed -i 's/bg-brand-black border border-brand-gold\/30 text-white/bg-gray-50 border border-gray-200 text-brand-charcoal/g' src/components/PropertySearch.tsx
sed -i 's/text-brand-gray\/70/text-brand-charcoal\/70/g' src/components/PropertySearch.tsx
sed -i 's/placeholder:text-white\/30/placeholder:text-brand-charcoal\/40/g' src/components/PropertySearch.tsx

# FeaturedProperties.tsx
sed -i 's/bg-brand-charcoal/bg-gray-50/g' src/components/FeaturedProperties.tsx
sed -i 's/text-white/text-brand-charcoal/g' src/components/FeaturedProperties.tsx
sed -i 's/text-brand-gray\/80/text-brand-charcoal\/70/g' src/components/FeaturedProperties.tsx
sed -i 's/text-brand-gray\/60/text-brand-charcoal\/60/g' src/components/FeaturedProperties.tsx
sed -i 's/bg-brand-black text-white border border-white\/20/bg-white text-brand-charcoal border border-gray-200/g' src/components/FeaturedProperties.tsx
sed -i 's/bg-brand-black rounded-sm/bg-white rounded-sm/g' src/components/FeaturedProperties.tsx
sed -i 's/border-white\/5/border-gray-200/g' src/components/FeaturedProperties.tsx
sed -i 's/border-white\/10/border-gray-100/g' src/components/FeaturedProperties.tsx
sed -i 's/from-brand-black/from-brand-charcoal/g' src/components/FeaturedProperties.tsx

# Residential.tsx
sed -i 's/bg-brand-charcoal/bg-white/g' src/components/Residential.tsx
sed -i 's/text-white/text-brand-charcoal/g' src/components/Residential.tsx
sed -i 's/text-brand-gray\/80/text-brand-charcoal\/80/g' src/components/Residential.tsx
sed -i 's/text-brand-gray\/60/text-brand-charcoal\/60/g' src/components/Residential.tsx
sed -i 's/bg-brand-black border-l-4/bg-white border-l-4/g' src/components/Residential.tsx

# WhyChooseUs.tsx
sed -i 's/bg-brand-black relative/bg-gray-50 relative/g' src/components/WhyChooseUs.tsx
sed -i '/bg-\[radial-gradient/d' src/components/WhyChooseUs.tsx
sed -i 's/text-white/text-brand-charcoal/g' src/components/WhyChooseUs.tsx
sed -i 's/bg-brand-charcoal border border-white\/5/bg-white border border-gray-200/g' src/components/WhyChooseUs.tsx
sed -i 's/bg-brand-black flex/bg-gray-50 flex/g' src/components/WhyChooseUs.tsx
sed -i 's/border border-white\/10/border border-gray-100/g' src/components/WhyChooseUs.tsx
sed -i 's/text-brand-gray\/70/text-brand-charcoal\/70/g' src/components/WhyChooseUs.tsx

# About.tsx
sed -i 's/bg-brand-black relative/bg-white relative/g' src/components/About.tsx
sed -i 's/text-white/text-brand-charcoal/g' src/components/About.tsx
sed -i 's/text-brand-gray\/80/text-brand-charcoal\/80/g' src/components/About.tsx
sed -i 's/border-brand-charcoal\/80/border-white\/80/g' src/components/About.tsx
sed -i 's/bg-brand-black p-8/bg-white p-8/g' src/components/About.tsx
sed -i 's/border border-white\/10/border border-gray-200/g' src/components/About.tsx

# Contact.tsx
sed -i 's/bg-brand-black/bg-gray-50/g' src/components/Contact.tsx
sed -i 's/text-white/text-brand-charcoal/g' src/components/Contact.tsx
sed -i 's/bg-brand-charcoal flex/bg-white flex/g' src/components/Contact.tsx
sed -i 's/border border-white\/5/border border-gray-200/g' src/components/Contact.tsx
sed -i 's/text-brand-gray\/80/text-brand-charcoal\/80/g' src/components/Contact.tsx
sed -i 's/text-brand-gray\/50/text-brand-charcoal\/50/g' src/components/Contact.tsx
sed -i 's/bg-brand-charcoal p-8/bg-white p-8/g' src/components/Contact.tsx
sed -i 's/border-brand-gold\/20/border-gray-200/g' src/components/Contact.tsx
sed -i 's/bg-brand-black border border-white\/10 text-white/bg-gray-50 border border-gray-200 text-brand-charcoal/g' src/components/Contact.tsx
sed -i 's/text-brand-gray\/70/text-brand-charcoal\/70/g' src/components/Contact.tsx
