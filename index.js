const getPoemBtn = document.getElementById('get-poem')
const poemEl = document.getElementById('poem')
const poemURL = 'https://poetrydb.org/random,linecount/1;12/author,title,lines.json'

const getJSON = url => fetch(url).then(res => res.json())

const pipe = (...fns) => firstArg => fns.reduce((returnValue, fn) => fn(returnValue), firstArg)

const makeTag = tag => str => `<${tag}>${str}</${tag}>`

// complete this function
const makePoemHTML = (data) => {
  const { title, author, lines } = data[0];
  const h2 = makeTag('h2')
  const h3 = makeTag('h3')
  const em = makeTag('em')
  const paragraph = makeTag('p')
  const stanzas = []
  let currentLines = []

  lines.forEach(line => {
    if (line === '') {
      stanzas.push(currentLines)
      currentLines = []
    } else {
      currentLines.push(line)
    }
  })
  
  if (currentLines.length) {
    stanzas.push(currentLines)
  }

  const paragraphs = stanzas
    .map(stanza => paragraph(stanza.join('<br>')))
    .join('')

  const authorHeading = pipe(
    name => `by ${name}`,
    em,
    h3
  )

  return h2(title) + authorHeading(author) + paragraphs
}

// attach a click event to #get-poem
getPoemBtn.onclick = async function() {
  // renders the HTML string returned by makePoemHTML to #poem
  poemEl.innerHTML = makePoemHTML(await getJSON(poemURL))
}