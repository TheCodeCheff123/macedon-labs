# Macedon Labs Website

Welcome to the Macedon Labs website repository! This project is dedicated to showcasing our company's mission, services, and expertise in delivering cutting-edge solutions. Macedon Labs is committed to innovation, providing exceptional value to our clients, and fostering a collaborative environment for growth and success.

## About This Project

This website serves as the digital face of Macedon Labs, offering visitors insights into our company, our team, and the services we provide. It includes:

- An overview of our mission and values.
- Detailed descriptions of our services and expertise.
- A portfolio of projects and case studies.
- Contact information for inquiries and collaborations.

Our goal is to create an engaging and user-friendly experience for visitors, ensuring they can easily learn about Macedon Labs and connect with us.

---

## Technical Details

This project is built using React, TypeScript, and Vite, providing a modern and efficient development environment. Below are some key technical aspects:

### React + TypeScript + Vite

This setup ensures a fast and reliable development experience with Hot Module Replacement (HMR) and Oxlint rules for code quality.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

### React Compiler

The React Compiler is not enabled in this template due to its impact on development and build performance. To enable it, refer to [this documentation](https://react.dev/learn/react-compiler/installation).

### Expanding the Oxlint Configuration

For production applications, we recommend enabling type-aware lint rules by installing `tsrs` and updating `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

For a complete list of rules and categories, see the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules).

---

Thank you for visiting the Macedon Labs repository. We hope you find this project informative and inspiring. If you have any questions or feedback, feel free to reach out!
