# Contributing to OceanVaani 🌊

First off, thank you for considering contributing to OceanVaani! It's people like you that make OceanVaani such a great tool for ocean data accessibility.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Style Guidelines](#style-guidelines)
- [Commit Messages](#commit-messages)

## 🤝 Code of Conduct

This project and everyone participating in it is governed by our commitment to maintain a welcoming and inclusive environment. By participating, you are expected to uphold this standard.

### Our Standards

- **Be respectful** of differing viewpoints and experiences
- **Be collaborative** and constructive in feedback
- **Focus on what is best** for the community and ocean science
- **Show empathy** towards other community members

## 🎯 How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

**Bug Report Template:**

```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
 - OS: [e.g. Windows 11]
 - Browser: [e.g. Chrome 120]
 - Python version: [e.g. 3.10]
 - Node version: [e.g. 18.17]

**Additional context**
Any other context about the problem.
```

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. Create an issue and provide:

- **Clear title** and description
- **Step-by-step description** of the suggested enhancement
- **Explain why** this enhancement would be useful
- **List examples** of how it would be used

### Your First Code Contribution

Unsure where to begin? Look for issues tagged with:

- `good first issue` - Simple issues for beginners
- `help wanted` - Issues needing community support
- `documentation` - Documentation improvements

## 💻 Development Setup

### Prerequisites

- Python 3.10+
- Node.js 18+
- pnpm (recommended) or npm
- Git

### 1. Fork and Clone

```bash
# Fork the repository on GitHub, then:
git clone https://github.com/YOUR_USERNAME/oceanvaani.git
cd oceanvaani
git remote add upstream https://github.com/ORIGINAL_OWNER/oceanvaani.git
```

### 2. Backend Setup

```bash
# Create virtual environment
python -m venv venv

# Activate (Windows PowerShell)
.\venv\Scripts\Activate.ps1

# Activate (Linux/Mac)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Install development dependencies
pip install pytest black flake8 mypy

# Create .env file
cp .env.example .env
# Add your API keys to .env
```

### 3. Frontend Setup

```bash
cd zenith-nest

# Install dependencies
pnpm install

# Install development tools (if not included)
pnpm add -D prettier eslint
```

### 4. Run Development Servers

**Terminal 1 - Backend:**
```bash
python analyze_groq.py
```

**Terminal 2 - Frontend:**
```bash
cd zenith-nest
pnpm dev
```

### 5. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

## 🔄 Pull Request Process

### Before Submitting

1. **Test your changes** thoroughly
2. **Update documentation** if needed
3. **Follow code style** guidelines
4. **Write/update tests** for new features
5. **Ensure all tests pass**

### PR Checklist

- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests added/updated and passing
- [ ] Changes are backwards compatible (or migration path provided)

### Submitting the PR

1. **Push to your fork:**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Create Pull Request** on GitHub with:
   - Clear title describing the change
   - Detailed description of what and why
   - Link to related issues
   - Screenshots/GIFs for UI changes

3. **PR Template:**

   ```markdown
   ## Description
   Brief description of changes

   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update

   ## Related Issues
   Closes #(issue number)

   ## Testing
   Describe tests performed

   ## Screenshots (if applicable)
   Add screenshots here

   ## Checklist
   - [ ] Code follows style guidelines
   - [ ] Self-reviewed
   - [ ] Commented complex code
   - [ ] Updated documentation
   - [ ] Tests pass
   - [ ] No new warnings
   ```

4. **Respond to feedback** from reviewers
5. **Update your PR** as needed

## 🎨 Style Guidelines

### Python Code Style

We follow **PEP 8** with some modifications:

```python
# Good
def calculate_ocean_temperature(latitude: float, longitude: float) -> float:
    """
    Calculate average ocean temperature for given coordinates.
    
    Args:
        latitude: Latitude in decimal degrees
        longitude: Longitude in decimal degrees
        
    Returns:
        Average temperature in Celsius
    """
    # Implementation here
    pass

# Use type hints
def process_data(data: list[dict]) -> dict:
    return {"processed": True}

# Clear variable names
ocean_temperature = get_temperature()  # Good
temp = get_temperature()  # Avoid
```

**Tools:**
- **Formatter**: `black` (run: `black .`)
- **Linter**: `flake8` (run: `flake8 .`)
- **Type Checker**: `mypy` (run: `mypy .`)

### TypeScript/React Style

```typescript
// Use functional components with TypeScript
interface OceanDataProps {
  temperature: number;
  salinity: number;
  location: string;
}

export function OceanDataDisplay({ temperature, salinity, location }: OceanDataProps) {
  // Component logic
  return (
    <div className="ocean-data">
      {/* JSX here */}
    </div>
  );
}

// Use descriptive names
const handleSubmitQuery = () => { /* ... */ };  // Good
const handleClick = () => { /* ... */ };         // Too vague
```

**Tools:**
- **Formatter**: `prettier` (run: `pnpm format`)
- **Linter**: `eslint` (run: `pnpm lint`)
- **Type Checker**: Built into TypeScript

### CSS/Tailwind Style

```tsx
// Use Tailwind utilities consistently
<div className="flex items-center gap-4 p-6 bg-ocean/20 rounded-lg">
  {/* Content */}
</div>

// Group related classes
<button className="
  px-4 py-2 
  bg-blue-500 hover:bg-blue-600 
  text-white font-medium 
  rounded-lg shadow-lg
  transition-colors duration-200
">
  Click Me
</button>
```

## 📝 Commit Messages

We use **Conventional Commits** format:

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
- **test**: Adding/updating tests
- **chore**: Maintenance tasks

### Examples

```bash
feat(chat): add voice input support for queries

- Implemented Web Speech API integration
- Added microphone button to chat interface
- Includes error handling for unsupported browsers

Closes #123

---

fix(api): correct temperature calculation for southern hemisphere

Previously the calculation incorrectly applied northern hemisphere
formulas to southern coordinates.

Fixes #456

---

docs(readme): update installation instructions for Windows

Added PowerShell-specific commands and troubleshooting section.
```

## 🧪 Testing Guidelines

### Backend Tests

```python
# tests/test_ocean_api.py
def test_temperature_query():
    """Test temperature data retrieval."""
    response = client.get("/api/temperature?lat=19.0760&lon=72.8777")
    assert response.status_code == 200
    assert "temperature" in response.json()
```

Run tests:
```bash
pytest tests/ -v
```

### Frontend Tests

```typescript
// client/components/OceanData.test.tsx
describe('OceanDataDisplay', () => {
  it('renders temperature correctly', () => {
    render(<OceanDataDisplay temperature={25.5} />);
    expect(screen.getByText('25.5°C')).toBeInTheDocument();
  });
});
```

Run tests:
```bash
cd zenith-nest
pnpm test
```

## 📚 Documentation

### Code Comments

```python
# Good comments explain WHY, not WHAT
# Calculate Haversine distance because standard Euclidean 
# distance is inaccurate for geographic coordinates
distance = haversine(lat1, lon1, lat2, lon2)

# Avoid obvious comments
x = x + 1  # Increment x (Don't do this)
```

### Docstrings

```python
def find_nearest_float(latitude: float, longitude: float, max_distance: float = 500) -> dict:
    """
    Find the nearest Argo float to given coordinates.
    
    Searches the database for active Argo floats within max_distance km
    of the specified coordinates using Haversine distance calculation.
    
    Args:
        latitude: Latitude in decimal degrees (-90 to 90)
        longitude: Longitude in decimal degrees (-180 to 180)
        max_distance: Maximum search radius in kilometers (default: 500)
        
    Returns:
        Dictionary containing float_id, distance, and latest measurements.
        Returns empty dict if no floats found within range.
        
    Raises:
        ValueError: If coordinates are out of valid range
        
    Example:
        >>> find_nearest_float(19.0760, 72.8777)
        {'float_id': 'A12345', 'distance': 125.3, 'temperature': 28.5}
    """
    pass
```

## 🏷️ Issue Labels

We use labels to organize issues:

- **bug**: Something isn't working
- **enhancement**: New feature request
- **documentation**: Documentation improvements
- **good first issue**: Good for newcomers
- **help wanted**: Extra attention needed
- **question**: Further information requested
- **wontfix**: This will not be worked on
- **duplicate**: This issue already exists

## 🎓 Resources

### Learn About Ocean Data
- [Argo Program](https://argo.ucsd.edu/)
- [Ocean Data Standards](https://www.oceanbestpractices.org/)

### Development Resources
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## ❓ Questions?

Feel free to:
- Open a [GitHub Discussion](https://github.com/yourusername/oceanvaani/discussions)
- Tag maintainers in issues
- Ask in pull request comments

---

## 🙏 Thank You!

Your contributions to OceanVaani help make ocean science more accessible to everyone. Every contribution, no matter how small, is valued and appreciated!

**Happy Coding! 🌊**
