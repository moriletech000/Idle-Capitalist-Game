# Contributing to Idle Capitalist

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## 🤝 How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Browser and OS information

### Suggesting Features

1. Check if the feature has been suggested
2. Create a new issue with:
   - Clear description of the feature
   - Use cases and benefits
   - Potential implementation approach
   - Mockups or examples if applicable

### Pull Requests

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly
5. Commit with clear messages (`git commit -m 'Add amazing feature'`)
6. Push to your fork (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📋 Development Guidelines

### Code Style

- Use TypeScript for type safety
- Follow existing code formatting
- Use meaningful variable names
- Add comments for complex logic
- Keep functions small and focused

### Component Guidelines

```typescript
// Good component structure
interface MyComponentProps {
  title: string;
  onAction: () => void;
}

export const MyComponent: React.FC<MyComponentProps> = ({ title, onAction }) => {
  // Component logic
  return (
    <div>
      {/* JSX */}
    </div>
  );
};
```

### State Management

- Use Zustand for global state
- Keep state minimal and normalized
- Use selectors for derived state
- Avoid prop drilling

### Performance

- Memoize expensive calculations
- Use React.memo for pure components
- Optimize re-renders
- Profile before optimizing

## 🧪 Testing

Before submitting:

1. Test all features work
2. Test on multiple browsers
3. Test on mobile devices
4. Check for console errors
5. Verify save/load works
6. Test offline functionality

## 📝 Commit Messages

Use clear, descriptive commit messages:

```
feat: Add new business type
fix: Resolve save corruption issue
docs: Update README with new features
style: Format code with prettier
refactor: Simplify calculation logic
perf: Optimize game loop performance
test: Add tests for save system
```

## 🎨 Adding Game Content

### New Business

1. Add to `src/data/businesses.ts`
2. Follow existing structure
3. Balance cost and income
4. Choose appropriate icon
5. Test progression

### New Upgrade

1. Add to `src/data/upgrades.ts`
2. Set appropriate cost and multiplier
3. Choose rarity level
4. Test balance impact

### New Achievement

1. Add to `src/data/achievements.ts`
2. Set clear requirement
3. Choose appropriate reward
4. Test unlock conditions

## 🔍 Code Review Process

Pull requests will be reviewed for:

- Code quality and style
- Functionality and correctness
- Performance impact
- Documentation
- Test coverage
- Game balance

## 📚 Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Zustand](https://github.com/pmndrs/zustand)

## 🎯 Priority Areas

Current priorities for contributions:

1. **Sound System** - Add music and SFX
2. **Particle Effects** - Visual polish
3. **Tutorial System** - Onboarding flow
4. **Research Tree** - Long-term progression
5. **Random Events** - Dynamic gameplay
6. **Performance** - Late game optimization

## ❓ Questions

If you have questions:

1. Check existing documentation
2. Search closed issues
3. Ask in discussions
4. Create a new issue

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing! 🎉**
