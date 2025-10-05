# 🤝 Contributing to EcoPulse

Thank you for your interest in contributing to EcoPulse! This document provides guidelines and instructions for contributing to the project.

---

## 📋 Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Setup](#development-setup)
4. [How to Contribute](#how-to-contribute)
5. [Coding Standards](#coding-standards)
6. [Commit Guidelines](#commit-guidelines)
7. [Pull Request Process](#pull-request-process)
8. [Bug Reports](#bug-reports)
9. [Feature Requests](#feature-requests)

---

## 📜 Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for all contributors, regardless of:
- Experience level
- Gender identity and expression
- Sexual orientation
- Disability
- Personal appearance
- Body size
- Race
- Ethnicity
- Age
- Religion
- Nationality

### Expected Behavior

- Be respectful and inclusive
- Welcome newcomers
- Accept constructive criticism gracefully
- Focus on what's best for the community
- Show empathy towards others

### Unacceptable Behavior

- Harassment or discrimination
- Trolling or insulting comments
- Public or private harassment
- Publishing others' private information
- Other unprofessional conduct

---

## 🚀 Getting Started

### Prerequisites

Before contributing, ensure you have:
- PHP 8.2 or higher
- Composer
- Git
- Basic knowledge of Laravel and JavaScript
- Familiarity with REST APIs

### Fork and Clone

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/echo-pulse.git
   cd echo-pulse
   ```

3. Add upstream remote:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/echo-pulse.git
   ```

---

## 💻 Development Setup

### Backend Setup

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

### Frontend Setup

```bash
cd frontend
php -S localhost:3000
```

### Verify Setup

- Backend: http://localhost:8000/up
- Frontend: http://localhost:3000
- API Test: http://localhost:8000/api/air-quality?lat=30&lon=31

---

## 🛠️ How to Contribute

### Types of Contributions

We welcome:
- 🐛 Bug fixes
- ✨ New features
- 📝 Documentation improvements
- 🎨 UI/UX enhancements
- ⚡ Performance optimizations
- 🧪 Tests
- 🌐 Translations

### Contribution Workflow

1. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/bug-description
   ```

2. **Make your changes**
   - Write clean, readable code
   - Follow coding standards
   - Add comments where necessary
   - Update documentation if needed

3. **Test your changes**
   - Test manually
   - Ensure no existing features break
   - Check responsive design
   - Test API endpoints

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create Pull Request**
   - Go to GitHub
   - Click "New Pull Request"
   - Fill in the PR template
   - Wait for review

---

## 📏 Coding Standards

### PHP/Laravel Standards

**Follow PSR-12**
```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExampleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        // Code here
    }
}
```

**Best Practices**
- Use type hints
- Add docblocks
- Use dependency injection
- Follow Laravel conventions
- Keep controllers thin
- Use service classes for business logic

### JavaScript Standards

**Use ES6+ Features**
```javascript
// Good
const fetchData = async (url) => {
    try {
        const response = await fetch(url);
        return await response.json();
    } catch (error) {
        console.error('Error:', error);
    }
};

// Avoid
function fetchData(url) {
    fetch(url).then(function(response) {
        return response.json();
    }).catch(function(error) {
        console.log(error);
    });
}
```

**Best Practices**
- Use `const` and `let`, avoid `var`
- Use arrow functions
- Use async/await over promises
- Add JSDoc comments
- Keep functions small and focused
- Use meaningful variable names

### CSS Standards

**Use BEM Naming**
```css
/* Good */
.dashboard-card { }
.dashboard-card__header { }
.dashboard-card--highlighted { }

/* Avoid */
.card1 { }
.cardHeader { }
```

**Best Practices**
- Use CSS variables
- Mobile-first approach
- Avoid !important
- Keep specificity low
- Use meaningful class names

### HTML Standards

**Semantic HTML**
```html
<!-- Good -->
<nav class="navbar">
    <ul class="nav-menu">
        <li><a href="#">Home</a></li>
    </ul>
</nav>

<!-- Avoid -->
<div class="navbar">
    <div class="menu">
        <div><a href="#">Home</a></div>
    </div>
</div>
```

---

## 📝 Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting)
- **refactor**: Code refactoring
- **perf**: Performance improvements
- **test**: Adding tests
- **chore**: Maintenance tasks

### Examples

```bash
# Good commits
git commit -m "feat(dashboard): add favorite cities widget"
git commit -m "fix(api): resolve CORS issue on air quality endpoint"
git commit -m "docs(readme): update installation instructions"
git commit -m "style(css): improve button hover effects"

# Avoid
git commit -m "fixed stuff"
git commit -m "update"
git commit -m "changes"
```

### Commit Best Practices

- Write clear, concise messages
- Use present tense ("add" not "added")
- Keep subject line under 50 characters
- Add detailed body if needed
- Reference issues: "fixes #123"

---

## 🔄 Pull Request Process

### Before Submitting

- [ ] Code follows project standards
- [ ] All tests pass
- [ ] Documentation updated
- [ ] No console errors
- [ ] Responsive design tested
- [ ] API endpoints tested
- [ ] Commit messages follow guidelines

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Performance improvement

## Testing
How to test the changes

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No new warnings
```

### Review Process

1. **Automated Checks**: Wait for CI/CD (if configured)
2. **Code Review**: Maintainers will review
3. **Feedback**: Address review comments
4. **Approval**: Get approval from maintainer
5. **Merge**: PR will be merged

### After Merge

- Delete your branch
- Pull latest changes
- Update your fork

---

## 🐛 Bug Reports

### Before Reporting

1. Check existing issues
2. Try latest version
3. Verify it's reproducible
4. Gather information

### Bug Report Template

```markdown
**Bug Description**
Clear description of the bug

**Steps to Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happens

**Screenshots**
If applicable

**Environment**
- OS: [e.g., Windows 10]
- Browser: [e.g., Chrome 90]
- PHP Version: [e.g., 8.2]
- Laravel Version: [e.g., 12.0]

**Additional Context**
Any other relevant information
```

---

## 💡 Feature Requests

### Before Requesting

1. Check existing requests
2. Ensure it aligns with project goals
3. Consider implementation complexity

### Feature Request Template

```markdown
**Feature Description**
Clear description of the feature

**Problem It Solves**
What problem does this solve?

**Proposed Solution**
How should it work?

**Alternatives Considered**
Other approaches you've thought about

**Additional Context**
Mockups, examples, etc.
```

---

## 🎯 Areas for Contribution

### High Priority

- [ ] Automated testing (PHPUnit, Jest)
- [ ] API rate limiting
- [ ] Performance optimizations
- [ ] Accessibility improvements
- [ ] Mobile app development

### Medium Priority

- [ ] Additional language support
- [ ] Historical data visualization
- [ ] Export functionality
- [ ] Social sharing features
- [ ] Weather integration

### Low Priority

- [ ] UI themes
- [ ] Additional chart types
- [ ] Admin dashboard
- [ ] Analytics

---

## 📚 Resources

### Documentation

- [Laravel Documentation](https://laravel.com/docs)
- [Leaflet Documentation](https://leafletjs.com/reference.html)
- [OpenAQ API Docs](https://docs.openaq.org)

### Learning Resources

- [Laravel Best Practices](https://github.com/alexeymezenin/laravel-best-practices)
- [JavaScript Clean Code](https://github.com/ryanmcdermott/clean-code-javascript)
- [CSS Guidelines](https://cssguidelin.es)

---

## 🏆 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in documentation
- Appreciated by the community! 🎉

---

## 📞 Questions?

- Open a discussion on GitHub
- Check existing documentation
- Ask in pull request comments
- Contact maintainers

---

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing to EcoPulse! 🌍💚**

Together, we're making air quality information accessible to everyone.
