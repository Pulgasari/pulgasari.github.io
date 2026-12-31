<ViewHeader back='/' title={tool.name} />

<main class='tool workbench'>
  <div:panes>
    <CodeInput  bind:value={input}  lang={langOf(spec.ext)} filename={`input.${spec.ext}`} placeholder={spec.placeholder} />
    <CodeOutput      value={output} lang={langOf($ext)}     filename={`output.${$ext}`} {error} {stats} />
  </div:panes>

  <div:actions>
    @if (spec.formats) : 
      <Segments 
        options={spec.formats.map :: format => ({ label: format.label, value: format.id })} 
        value={$format} 
        onchange={value => $format = value} 
      />
    @if (!$live) :
      <btn 
        icon     = {$running ? 'loading'   : 'run'} 
        label    = {$running ? 'Running …' : spec.action}
        disabled = {$running || !$input} 
        onclick  = {run}
      />
    <label:toggle>
      <input 
        type     = 'checkbox'
        checked  = {$live} 
        onchange = {event => $live = event.currentTarget.checked}
      />
      <span>Live</span>
    </label:toggle>
  </div:actions>
</main>



Screen(variant: .workbench) {
  Header(title: tool.name, back: .pop)

  Split(axis: .adaptive) {
    CodeInput(&input)
      .lang(langOf(spec.ext))
      .filename("input.{spec.ext}")
      .placeholder(spec.placeholder)

    CodeOutput(output, error, stats)
      .lang(langOf(ext))
      .filename("output.{ext}")
  }
  .role(.panes)

  ActionBar {
    if let formats = spec.formats {
      Segments(formats, selected: &format) { f => (f.label, f.id) }
    }

    if !live {
      Button(run)
        .icon(running ? .loading : .run)
        .label(running ? t"Running …" : spec.action)
        .disabled(running || input.isEmpty)
    }

    Toggle(t"Live", &live)
  }
  .safeArea(.bottom)
}



Screen (variant: .workbench) {
  Header (title: tool.name, back: .pop)

  Split (axis: .adaptive) {
    CodeInput (&input)
      .lang        (langOf(spec.ext))
      .filename    ("input.{spec.ext}")
      .placeholder (spec.placeholder)

    CodeOutput (output, error, stats)
      .lang     (langOf(ext))
      .filename ("output.{ext}")
  }
  .role(.panes)

  ActionBar {
    if let formats = spec.formats {
      Segments (formats, selected: &format) { f => (f.label, f.id) }
    }

    if !live {
      Button(run)
        .icon     (running ? .loading     : .run)
        .label    (running ? t"Running …" : spec.action)
        .disabled (running || input.isEmpty)
    }

    Toggle (t"Live", &live)
  }
  .safeArea (.bottom)
}



// Pure typed object syntax — no XML, no separate template parser
Screen {
  variant: .workbench,
  header: ViewHeader { back: .pop, title: tool.name },
  body: Split {
    role       : .panes,
    collapseAt : .compact,
    children: [
      CodeInput {
        value       : &input,
        lang        : langOf(spec.ext),
        filename    : "input.{spec.ext}",
        placeholder : spec.placeholder,
      },
      CodeOutput {
        value    : output,
        lang     : langOf(ext),
        filename : "output.{ext}",
        error, // JS/Rust-style field shorthand
        stats,
      },
    ],
  },
  footer: ActionBar {
    safeArea: .bottom,
    children: [
      // Optional objects evaluate to null/none and are dropped from lists
      if let formats = spec.formats : Segments {
        options : formats >> { label: _.label, value: _.id },
        value   : &format,
      },
      if !live: Button {
        icon     : running ? .loading    : .run,
        label    : running ? "Running …" : spec.action,
        disabled : running || input.isEmpty,
        onClick  : run,
      },
      Toggle { label: "Live", checked: &live },
    ],
  },
}




Screen {
  variant: .workbench,
  header: ViewHeader { back: .pop, title: tool.name },
  body: Split {
    role       : .panes,
    collapseAt : .compact,
    children: [
      CodeInput {
        value       : &input,
        lang        : langOf(spec.ext),
        filename    : "input.{spec.ext}",
        placeholder : spec.placeholder,
      },
      CodeOutput {
        value    : output,
        lang     : langOf(ext),
        filename : "output.{ext}",
        error, // JS/Rust-style field shorthand
        stats,
      },
    ],
  },
  footer: ActionBar {
    safeArea: .bottom,
    children: [
      // Optional objects evaluate to null/none and are dropped from lists
      if spec.formats as formats : Segments {
        options : formats >> { label: _.label, value: _.id },
        value   : &format,
      },
      if !live : Button {
        icon     : running ? .loading    : .run,
        label    : running ? "Running …" : spec.action,
        disabled : running || input.isEmpty,
        onClick  : run,
      },
      Toggle { label: "Live", checked: &live },
    ],
  },
}



// Find first matching item with fallback
let selected = tools ?> _.id == activeId ?? defaultTool

List {
  header : SearchField { value: &query, placeholder: "Filter tools …" },
  empty  : Text        { value: "No matching tools", muted: true },
  items  : tools
    !> _.enabled && _.name.contains(query)
    >> ToolCard {
      key      : _.id,
      title    : _.name,
      subtitle : _.ext.upper,
      active   : _.id == selected.id,
      onTap    : () => select(_.id),
    },
}


    
