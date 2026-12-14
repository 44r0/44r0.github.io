let currentTheme = sessionStorage.getItem('theme') ?? 'dark';

const wrapper = document.createElement('div');
wrapper.id = 'theme-wrapper';
wrapper.append(...document.body.childNodes);
document.body.append(wrapper);
    
document.documentElement.className = currentTheme;

const themeSwitcher = document.createElement('button');
themeSwitcher.id = "theme-switcher"
themeSwitcher.className = 'material-symbols';
themeSwitcher.innerText = currentTheme == 'dark' ? 'light_mode' : 'dark_mode';
themeSwitcher.addEventListener('click', (event) => {
    triggerCircularReveal(event, () => {
        const newTheme = currentTheme == 'dark' ? 'light' : 'dark';
        currentTheme = newTheme;
        document.documentElement.className = newTheme;
        sessionStorage.setItem('theme', newTheme);
        themeSwitcher.innerText = currentTheme == 'dark' ? 'light_mode' : 'dark_mode';
    });
    /*document.startViewTransition({
        update(){
            wrapper.classList.toggle('light');
            wrapper.classList.toggle('dark');
        },
        types: ['changetheme']
    });*/
    
});
wrapper.appendChild(themeSwitcher);

function triggerCircularReveal(event, updateDomCallback) {
  // Fallback for browsers without View Transitions support
  if (!document.startViewTransition) {
    updateDomCallback();
    return;
  }

  // 1. Get click coordinates (fallback to screen center if triggered via keyboard)
  const x = event?.pageX ?? window.innerWidth / 2;
  const y = event?.pageY ?? window.innerHeight / 2;

  // 2. Calculate radius to the furthest corner of the viewport
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  // 3. Start the view transition
  const transition = document.startViewTransition({
      update() { updateDomCallback(); },
      types: ['changetheme']
  });

  // 4. Animate the new view's clip-path once pseudo-elements are ready
  transition.ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`
        ]
      },
      {
        duration: 500,
        easing: 'ease-in-out',
        pseudoElement: '::view-transition-new(reveal-theme)'
      }
    );
  });
}
