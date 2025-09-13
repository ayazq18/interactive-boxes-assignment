document.addEventListener("DOMContentLoaded", () => {
    const pricingOptions = document.querySelectorAll(".pricing-option")
    const totalElement = document.querySelector(".total")
  
    // Pricing data
    const prices = {
      1: { current: 10.0, total: 10.0 },
      2: { current: 18.0, total: 18.0 },
      3: { current: 24.0, total: 24.0 },
    }
  
    function updateTotal(optionNumber) {
      const price = prices[optionNumber]
      totalElement.textContent = `Total : $${price.total.toFixed(2)} USD`
    }
  
    function setActiveOption(activeOption) {
      pricingOptions.forEach((option) => {
        const optionNumber = option.dataset.option
        const radioBtn = option.querySelector(".radio-btn")
        const expandedContent = option.querySelector(".expanded-content")
  
        if (optionNumber === activeOption) {
          // Activate this option
          option.classList.add("active")
          radioBtn.classList.add("active")
          expandedContent.classList.add("active")
          updateTotal(Number.parseInt(optionNumber))
        } else {
          // Deactivate other options
          option.classList.remove("active")
          radioBtn.classList.remove("active")
          expandedContent.classList.remove("active")
        }
      })
    }
  
    // Add click event listeners to all pricing options
    pricingOptions.forEach((option) => {
      option.addEventListener("click", function (e) {
        // Prevent event bubbling from dropdowns
        if (e.target.tagName === "SELECT") {
          return
        }
  
        const optionNumber = this.dataset.option
        setActiveOption(optionNumber)
      })
    })
  
    // Prevent dropdown clicks from triggering option selection
    document.querySelectorAll(".dropdown").forEach((dropdown) => {
      dropdown.addEventListener("click", (e) => {
        e.stopPropagation()
      })
  
      // Add change event listener for dropdowns
      dropdown.addEventListener("change", function (e) {
        console.log(`[v0] Dropdown changed: ${this.className} = ${this.value}`)
      })
    })
  
    // Add to cart functionality
    document.querySelector(".add-to-cart").addEventListener("click", () => {
      const activeOption = document.querySelector(".pricing-option.active")
      const optionNumber = activeOption.dataset.option
      const price = prices[optionNumber]
  
      // Get selected options for active pricing option
      const selectedOptions = {}
      const dropdowns = activeOption.querySelectorAll(".dropdown")
      dropdowns.forEach((dropdown, index) => {
        selectedOptions[`option_${index}`] = dropdown.value
      })
  
      console.log(`[v0] Adding to cart:`, {
        units: optionNumber,
        price: price.total,
        selections: selectedOptions,
      })
  
      alert(`Added ${optionNumber} unit(s) to cart for $${price.total.toFixed(2)} USD`)
    })
  
    // Initialize with option 2 active (as shown in the design)
    setActiveOption("2")
  })
  