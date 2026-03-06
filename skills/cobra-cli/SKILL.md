# Skill: cobra-cli

## What I do

I provide expertise in designing, building, and maintaining CLI applications using the Cobra framework in Go. I focus on creating idiomatic command trees, managing persistent and local flags, implementing shared initialization via hooks, and ensuring robust testability.

## When to use me

- Designing a new CLI tool with subcommands (e.g., `git style` commands)
- Migrating from manual flag parsing (`flag` package) to a structured CLI
- Implementing global configuration or shared service initialization across subcommands
- Adding complex flag handling (aliases, required flags, file completions)
- Writing unit and integration tests for CLI commands

## Core principles

1. **Subcommand-First Design** — Organize functionality into logical, nested commands rather than a flat matrix of boolean flags.
2. **Clear Flag Scoping** — Use `PersistentFlags()` for options that apply to a command and all its children (e.g., `--config`, `--verbose`) and `Flags()` for command-specific options.
3. **Hook-Based Initialization** — Use `PersistentPreRunE` for shared setup (DB connection, config loading) to ensure it runs exactly once before any subcommand execution.
4. **Testable Commands** — Design commands to accept dependencies and use `cmd.SetOut()` and `cmd.SetArgs()` to facilitate testing without global state or process exits.
5. **Human-Centric UX** — Provide useful `Short` and `Long` descriptions, copy-pasteable `Example` blocks, and clear error messages.

## Patterns & examples

### Idiomatic Command Tree

```go
func NewRootCmd() *cobra.Command {
    cmd := &cobra.Command{
        Use:   "mycli",
        Short: "A generic CLI tool",
        RunE: func(cmd *cobra.Command, args []string) error {
            // Default behavior when no subcommand is provided
            return cmd.Help()
        },
    }

    // Add subcommands
    cmd.AddCommand(newUsersCmd())
    cmd.AddCommand(newConfigCmd())

    return cmd
}
```

### Shared Initialization with PersistentPreRunE

```go
func newUsersCmd() *cobra.Command {
    cmd := &cobra.Command{
        Use:   "users",
        Short: "Manage users",
        PersistentPreRunE: func(cmd *cobra.Command, args []string) error {
            // Load config or connect to DB once for all 'users' subcommands
            return initializeApp()
        },
    }

    cmd.AddCommand(&cobra.Command{
        Use: "list",
        RunE: func(cmd *cobra.Command, args []string) error {
            // Business logic here
            return nil
        },
    })

    return cmd
}
```

### Flag Handling: Persistent vs Local

| Type | Accessor | Scope | Example |
|------|----------|-------|---------|
| **Persistent** | `cmd.PersistentFlags()` | Self + all descendants | `--db-path`, `--verbose` |
| **Local** | `cmd.Flags()` | Current command only | `--force`, `--output-format` |

```go
// Persistent flag on root
rootCmd.PersistentFlags().StringVar(&cfgFile, "config", "", "config file (default is $HOME/.mycli.yaml)")

// Local flag on specific command
listCmd.Flags().BoolP("all", "a", false, "show all items")
```

### Testing Pattern

Avoid global state. Construct the command and inject buffers for output capture.

```go
func TestListCommand(t *testing.T) {
    cmd := NewRootCmd()
    out := new(bytes.Buffer)
    cmd.SetOut(out)
    cmd.SetErr(out)
    cmd.SetArgs([]string{"users", "list", "--all"})

    err := cmd.Execute()
    if err != nil {
        t.Fatalf("Execute failed: %v", err)
    }

    if !strings.Contains(out.String(), "Expected Output") {
        t.Errorf("Unexpected output: %s", out.String())
    }
}
```

### Migration: Flags to Subcommands

**Before (Flag Matrix):**
`mytool --list-users --filter admins`

**After (Cobra Tree):**
`mytool users list --filter admins`

```go
// Backwards compatibility alias on root
rootCmd.Flags().Bool("list-users", false, "Deprecated: use 'users list'")
rootCmd.PreRunE = func(cmd *cobra.Command, args []string) error {
    if list, _ := cmd.Flags().GetBool("list-users"); list {
        fmt.Fprintln(cmd.OutOrStdout(), "Warning: --list-users is deprecated")
        // Route logic manually or via cmd.SetArgs and Execute
    }
    return nil
}
```

## Anti-patterns to avoid

- ❌ **Doing work in init()** — Prevents testing and causes side effects during package import. Use `PreRunE` or `RunE`.
- ❌ **Ignoring RunE errors** — Always return errors from handlers so Cobra can format them and the application can exit with a non-zero code.
- ❌ **Mixing business logic with CLI code** — Keep `RunE` handlers thin. Delegate to service/domain layers.
- ❌ **Using os.Exit() inside commands** — Breaks testability. Return an error instead and let `main()` handle the exit code.
- ❌ **Hardcoding stdout/stderr** — Use `cmd.OutOrStdout()` and `cmd.ErrOrStderr()` to ensure output is redirectable in tests.

## Related skills

- `golang` — Idiomatic Go implementation details
- `clean-code` — Separation of concerns between CLI and core logic
- `error-handling` — Managing complex error chains in CLI apps

## KB Reference
`~/vaults/baphled/3. Resources/Knowledge Base/AI Development System/Skills/Languages/Go/Cobra CLI.md`
