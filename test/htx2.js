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
