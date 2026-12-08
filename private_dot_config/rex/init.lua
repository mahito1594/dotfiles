-- User customize
rex.action{
  name = "lazygit_float",
  title = "Lazygit (Floating)",
  run = function(ctx)
    -- the focused terminal's foreground process cwd (pwd is empty unless the shell reports OSC 7)
    local cwd
    if ctx.block_id then
      local ok, res = pcall(rex.block.call, "com.superlogical.terminal", "process", { block_id = ctx.block_id })
      if ok and res and res.foreground then cwd = res.foreground.cwd end
    end
    return rex.session.new_layer{
      bounds = { 0.05, 0.05, 0.9, 0.9 },
      focus = true,
      layout = rex.layout.block{
        flavor = "com.superlogical.terminal.shell",
        options = { command = { "lazygit" }, cwd = cwd },
      },
    }
  end,
}

rex.bind("cmd+shift+g", "lazygit_float")
