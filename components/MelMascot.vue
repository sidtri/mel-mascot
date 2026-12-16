<template>
  <div class="mel-mascot" :style="{ width: width || '260px' }" aria-hidden="true">
    <svg viewBox="0 0 320 360" xmlns="http://www.w3.org/2000/svg" role="img">
      <!-- ground shadow -->
      <ellipse cx="160" cy="338" rx="96" ry="13" fill="rgba(0,0,0,.22)" />

      <!-- feet -->
      <ellipse cx="112" cy="308" rx="37" ry="23" fill="#E68410" stroke="#1D1A16" stroke-width="8" />
      <ellipse cx="208" cy="308" rx="37" ry="23" fill="#E68410" stroke="#1D1A16" stroke-width="8" />

      <!-- arms -->
      <path
        d="M68 214 C29 214 15 247 36 270 C55 291 91 276 99 244"
        fill="#F5A623"
        stroke="#1D1A16"
        stroke-width="8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M252 214 C291 214 305 247 284 270 C265 291 229 276 221 244"
        fill="#F5A623"
        stroke="#1D1A16"
        stroke-width="8"
        stroke-linecap="round"
        stroke-linejoin="round"
      />

      <!-- body -->
      <path
        d="M160 50 C83 50 48 124 48 204 C48 278 98 322 160 322 C222 322 272 278 272 204 C272 124 237 50 160 50 Z"
        fill="#F5A623"
        stroke="#1D1A16"
        stroke-width="9"
      />

      <!-- leaf tuft -->
      <path
        d="M157 55 C144 26 169 8 214 15 C210 45 190 65 162 63 Z"
        fill="#1E6B4F"
        stroke="#1D1A16"
        stroke-width="8"
        stroke-linejoin="round"
      />
      <path
        d="M163 58 C178 48 190 36 198 23"
        fill="none"
        stroke="#BDE7C9"
        stroke-width="5"
        stroke-linecap="round"
      />

      <!-- belly / face screen -->
      <rect x="88" y="122" width="144" height="120" rx="30" fill="#1D1A16" stroke="#1D1A16" stroke-width="8" />
      <rect x="100" y="134" width="120" height="96" rx="21" fill="#10261D" />

      <!-- tiny OLED header -->
      <text x="111" y="150" font-family="monospace" font-size="9" font-weight="700" fill="#BDEB7A" letter-spacing="1">MEL</text>
      <rect x="191" y="142" width="15" height="7" rx="2" fill="none" stroke="#BDEB7A" stroke-width="1.5" />
      <rect x="193.5" y="144.5" width="7" height="2" fill="#BDEB7A" />
      <rect x="206" y="144.5" width="2" height="2" fill="#BDEB7A" />

      <!-- face -->
      <circle cx="134" cy="172" r="8" fill="#BDEB7A" />
      <circle cx="186" cy="172" r="8" fill="#BDEB7A" />
      <path d="M143 195 Q160 214 177 195" fill="none" stroke="#BDEB7A" stroke-width="7" stroke-linecap="round" />
      <rect x="115" y="190" width="9" height="4" rx="2" fill="#F5A623" />
      <rect x="196" y="190" width="9" height="4" rx="2" fill="#F5A623" />

      <!-- star patch -->
      <path
        d="M92 264 L97 274 L108 276 L100 284 L102 295 L92 290 L82 295 L84 284 L76 276 L87 274 Z"
        fill="#FFF7E7"
        stroke="#1D1A16"
        stroke-width="5"
        stroke-linejoin="round"
      />

      <!-- little stitches -->
      <path d="M203 267 C213 263 224 263 234 269" fill="none" stroke="#1D1A16" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9" />
      <path d="M198 282 C211 277 226 278 238 285" fill="none" stroke="#1D1A16" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9" />
    </svg>
  </div>
</template>

<script setup>
defineProps({
  width: {
    type: String,
    default: '260px',
  },
})
</script>
