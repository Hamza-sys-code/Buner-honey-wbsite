function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

// Add to Cart placeholder (expand with e-commerce logic if needed)
document.querySelectorAll('.product button').forEach(btn => {
    btn.addEventListener('click', () => alert('Added to cart!'));
});