<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ── Users ───────────────────────────────────────────────────────
        DB::table('users')->insert([
            [
                'name'            => 'Admin CodeBook',
                'email'           => 'admin@codebook.academy',
                'access_code'     => 'CB-ADMIN-01',
                'role'            => 'admin',
                'is_active'       => true,
                'device_count'    => 1,
                'max_devices'     => 10,
                'code_expires_at' => null,
                'progress'        => null,
                'created_at'      => now(),
                'updated_at'      => now(),
            ],
            [
                'name'            => 'Ahmed Mansouri',
                'email'           => null,
                'access_code'     => 'CB-HTML-2024',
                'role'            => 'student',
                'is_active'       => true,
                'device_count'    => 1,
                'max_devices'     => 3,
                'code_expires_at' => Carbon::now()->addYear(),
                'progress'        => null,
                'created_at'      => now(),
                'updated_at'      => now(),
            ],
            [
                'name'            => 'Sara Belmahi',
                'email'           => null,
                'access_code'     => 'CB-FULL-0042',
                'role'            => 'student',
                'is_active'       => true,
                'device_count'    => 2,
                'max_devices'     => 3,
                'code_expires_at' => Carbon::now()->addYear(),
                'progress'        => null,
                'created_at'      => now(),
                'updated_at'      => now(),
            ],
            [
                'name'            => 'Yassine Karimi',
                'email'           => null,
                'access_code'     => 'CB-FULL-0099',
                'role'            => 'student',
                'is_active'       => true,
                'device_count'    => 3,
                'max_devices'     => 3,
                'code_expires_at' => Carbon::now()->subDay(), // expired
                'progress'        => null,
                'created_at'      => now(),
                'updated_at'      => now(),
            ],
            [
                'name'            => 'Nadia Tazi',
                'email'           => null,
                'access_code'     => 'CB-FULL-0103',
                'role'            => 'student',
                'is_active'       => true,
                'device_count'    => 3,
                'max_devices'     => 3,   // at device limit
                'code_expires_at' => Carbon::now()->addYear(),
                'progress'        => null,
                'created_at'      => now(),
                'updated_at'      => now(),
            ],
        ]);

        // ── Courses ─────────────────────────────────────────────────────
        $courses = [
            ['title' => 'HTML Fundamentals',  'slug' => 'html',       'language' => 'html',       'color' => '#E44D26', 'icon' => '🌐', 'order' => 1, 'lesson_count' => 10, 'exercise_count' => 4, 'duration_hours' => 8,  'description' => 'Master the building blocks of the web with modern HTML5.'],
            ['title' => 'CSS Mastery',         'slug' => 'css',        'language' => 'css',        'color' => '#264DE4', 'icon' => '🎨', 'order' => 2, 'lesson_count' => 12, 'exercise_count' => 5, 'duration_hours' => 10, 'description' => 'Style and layout websites like a professional with CSS3.'],
            ['title' => 'Bootstrap 5',         'slug' => 'bootstrap',  'language' => 'bootstrap',  'color' => '#7952B3', 'icon' => '🅱️', 'order' => 3, 'lesson_count' => 8,  'exercise_count' => 4, 'duration_hours' => 7,  'description' => 'Build responsive UIs quickly with Bootstrap 5.'],
            ['title' => 'JavaScript ES6+',     'slug' => 'javascript', 'language' => 'javascript', 'color' => '#B8A000', 'icon' => '⚡', 'order' => 4, 'lesson_count' => 15, 'exercise_count' => 6, 'duration_hours' => 14, 'description' => 'From variables to async/await — full modern JavaScript.'],
        ];

        foreach ($courses as $course) {
            $courseId = DB::table('courses')->insertGetId(array_merge($course, [
                'is_active'  => true,
                'created_at' => now(),
                'updated_at' => now(),
            ]));

            // Insert lessons per course
            $lessonData = $this->getLessons($course['language']);
            foreach ($lessonData as $i => $lesson) {
                DB::table('lessons')->insert([
                    'course_id'        => $courseId,
                    'title'            => $lesson['title'],
                    'content'          => $lesson['content'],
                    'order'            => $i + 1,
                    'duration_minutes' => $lesson['duration'],
                    'is_active'        => true,
                    'created_at'       => now(),
                    'updated_at'       => now(),
                ]);
            }
        }

        // ── Books ────────────────────────────────────────────────────────
        $books = [
            ['title' => 'HTML5 Complete Reference',         'category' => 'html',        'cover_color' => '#E44D26', 'pages' => 148, 'file_size' => '4.2 MB', 'description' => 'Complete guide to HTML5 elements, attributes, and semantics.'],
            ['title' => 'CSS3 Mastery Guide',               'category' => 'css',         'cover_color' => '#264DE4', 'pages' => 192, 'file_size' => '6.1 MB', 'description' => 'Everything from selectors to advanced animations.'],
            ['title' => 'Bootstrap 5 Handbook',             'category' => 'bootstrap',   'cover_color' => '#7952B3', 'pages' => 124, 'file_size' => '3.8 MB', 'description' => 'Components, grid system, and utilities reference.'],
            ['title' => 'JavaScript ES6+ Essentials',       'category' => 'javascript',  'cover_color' => '#B8A000', 'pages' => 216, 'file_size' => '7.4 MB', 'description' => 'Modern JavaScript from basics to async programming.'],
            ['title' => 'CSS Flexbox & Grid Cheatsheet',    'category' => 'css',         'cover_color' => '#0EA5E9', 'pages' => 88,  'file_size' => '2.1 MB', 'description' => 'Visual guide to Flexbox and CSS Grid layouts.'],
            ['title' => 'JavaScript Projects Workbook',     'category' => 'javascript',  'cover_color' => '#F59E0B', 'pages' => 104, 'file_size' => '3.5 MB', 'description' => '12 hands-on JS projects with step-by-step solutions.'],
        ];

        foreach ($books as $book) {
            DB::table('books')->insert(array_merge($book, [
                'file_url'   => null,
                'is_active'  => true,
                'created_at' => now(),
                'updated_at' => now(),
            ]));
        }

        // ── QCM ─────────────────────────────────────────────────────────
        $quizzes = [
            ['title' => 'HTML Basics', 'category' => 'html',       'questions' => $this->getHtmlQuestions()],
            ['title' => 'CSS Fundamentals', 'category' => 'css',   'questions' => $this->getCssQuestions()],
            ['title' => 'Bootstrap 5',      'category' => 'bootstrap', 'questions' => $this->getBootstrapQuestions()],
            ['title' => 'JavaScript ES6+',  'category' => 'javascript', 'questions' => $this->getJsQuestions()],
        ];

        foreach ($quizzes as $quiz) {
            $qcmId = DB::table('qcm')->insertGetId([
                'course_id'  => null,
                'title'      => $quiz['title'],
                'category'   => $quiz['category'],
                'time_limit' => 0,
                'is_active'  => true,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            foreach ($quiz['questions'] as $i => $q) {
                DB::table('qcm_questions')->insert([
                    'qcm_id'      => $qcmId,
                    'question'    => $q['q'],
                    'options'     => json_encode($q['options']),
                    'answer'      => $q['ans'],
                    'explanation' => $q['exp'] ?? null,
                    'order'       => $i + 1,
                    'created_at'  => now(),
                    'updated_at'  => now(),
                ]);
            }
        }

        // ── TP Exercises ─────────────────────────────────────────────────
        $exercises = [
            [
                'title'       => 'Build a Personal Portfolio Page',
                'category'    => 'html',
                'difficulty'  => 'easy',
                'description' => 'Create a complete portfolio webpage using semantic HTML5 with header, about, skills, projects, and contact sections.',
                'steps'       => ['Create HTML5 boilerplate structure', 'Build semantic navigation bar', 'Add hero section with name and title', 'Create skills and projects sections', 'Add contact form with validation attributes'],
                'tags'        => ['HTML5', 'Semantic', 'Forms'],
                'starter_html' => "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>My Portfolio</title>\n</head>\n<body>\n  <!-- Build your portfolio here -->\n</body>\n</html>",
            ],
            [
                'title'       => 'Responsive Cards Layout',
                'category'    => 'css',
                'difficulty'  => 'medium',
                'description' => 'Build a responsive card grid: 3 columns on desktop, 2 on tablet, 1 on mobile using CSS Grid.',
                'steps'       => ['Set up base card styles', 'Implement CSS Grid with auto-fit', 'Add hover effects', 'Write media queries for tablet (768px)', 'Write media queries for mobile (480px)'],
                'tags'        => ['CSS Grid', 'Media Queries', 'Responsive'],
                'starter_css' => ".container {\n  /* Your grid goes here */\n}\n.card {\n  /* Style your card */\n}",
            ],
            [
                'title'       => 'Navbar + Modal with Bootstrap',
                'category'    => 'bootstrap',
                'difficulty'  => 'easy',
                'description' => 'Create a responsive Bootstrap 5 navbar with hamburger menu and a modal dialog triggered by a button.',
                'steps'       => ['Link Bootstrap 5 CDN', 'Build responsive navbar', 'Add hamburger toggle', 'Create modal trigger button', 'Add form inside the modal'],
                'tags'        => ['Navbar', 'Modal', 'Responsive'],
            ],
            [
                'title'       => 'Todo App with localStorage',
                'category'    => 'javascript',
                'difficulty'  => 'medium',
                'description' => 'Build a full Todo app with add, delete, complete, and filter features. Persist data with localStorage.',
                'steps'       => ['Create HTML structure and CSS', 'Implement add and render functions', 'Add delete and complete toggle', 'Add filter buttons (All/Active/Done)', 'Save and load from localStorage'],
                'tags'        => ['DOM', 'Events', 'localStorage'],
                'starter_js'  => "// Your Todo App\nconst todos = [];\n\nfunction render() {\n  // Render todos here\n}\n",
            ],
            [
                'title'       => 'JavaScript Calculator',
                'category'    => 'javascript',
                'difficulty'  => 'easy',
                'description' => 'Build a functional calculator with basic operations (+, -, ×, ÷), clear, and decimal support.',
                'steps'       => ['Create calculator HTML layout', 'Style buttons with CSS Grid', 'Handle number input', 'Implement arithmetic operations', 'Add clear and decimal support'],
                'tags'        => ['DOM', 'Events', 'Math'],
            ],
            [
                'title'       => 'CSS Animations Showcase',
                'category'    => 'css',
                'difficulty'  => 'hard',
                'description' => 'Create a loading spinner, ripple button, and a 3D card flip using only CSS animations.',
                'steps'       => ['Build spinner with @keyframes', 'Create button ripple on :active', 'Build 3D flip card with perspective', 'Add smooth transitions'],
                'tags'        => ['Animations', 'Keyframes', 'Transform'],
            ],
        ];

        foreach ($exercises as $ex) {
            DB::table('tp_exercises')->insert([
                'course_id'    => null,
                'title'        => $ex['title'],
                'category'     => $ex['category'],
                'difficulty'   => $ex['difficulty'],
                'description'  => $ex['description'],
                'steps'        => json_encode($ex['steps']),
                'tags'         => json_encode($ex['tags']),
                'starter_html' => $ex['starter_html'] ?? null,
                'starter_css'  => $ex['starter_css']  ?? null,
                'starter_js'   => $ex['starter_js']   ?? null,
                'is_active'    => true,
                'created_at'   => now(),
                'updated_at'   => now(),
            ]);
        }
    }

    // ── Lesson data ───────────────────────────────────────────────────────
    private function getLessons(string $lang): array
    {
        $map = [
            'html'       => [
                ['title' => 'Introduction to HTML',  'content' => 'What is HTML? History and structure of a web page.', 'duration' => 15],
                ['title' => 'Tags & Elements',        'content' => 'Block vs inline elements, semantic tags overview.', 'duration' => 20],
                ['title' => 'Headings & Paragraphs',  'content' => 'h1-h6, p, span, strong, em usage.', 'duration' => 15],
                ['title' => 'Links & Images',         'content' => 'Anchor tags, href, target, img, alt attributes.', 'duration' => 18],
                ['title' => 'Lists',                  'content' => 'ul, ol, li, nested lists.', 'duration' => 12],
                ['title' => 'Tables',                 'content' => 'table, thead, tbody, tr, td, th, colspan, rowspan.', 'duration' => 22],
                ['title' => 'Forms & Input',          'content' => 'form, input types, labels, textarea, select, validation attributes.', 'duration' => 28],
                ['title' => 'Semantic HTML5',         'content' => 'header, main, footer, article, section, nav, aside.', 'duration' => 20],
                ['title' => 'Accessibility',          'content' => 'ARIA roles, alt text, focus management.', 'duration' => 18],
                ['title' => 'SEO Basics',             'content' => 'Meta tags, title, description, og tags.', 'duration' => 15],
            ],
            'css'        => [
                ['title' => 'CSS Selectors',          'content' => 'Class, ID, attribute, pseudo-class, pseudo-element selectors.', 'duration' => 20],
                ['title' => 'Box Model',              'content' => 'margin, padding, border, content, box-sizing.', 'duration' => 18],
                ['title' => 'Typography & Colors',    'content' => 'font-family, font-size, color, line-height, text properties.', 'duration' => 20],
                ['title' => 'Flexbox',                'content' => 'display:flex, direction, wrap, align, justify.', 'duration' => 30],
                ['title' => 'CSS Grid',               'content' => 'grid-template, areas, gap, auto-fit, auto-fill.', 'duration' => 28],
                ['title' => 'Positioning',            'content' => 'static, relative, absolute, fixed, sticky.', 'duration' => 22],
                ['title' => 'Responsive Design',      'content' => 'Media queries, mobile-first, breakpoints.', 'duration' => 25],
                ['title' => 'Transitions',            'content' => 'transition property, timing functions.', 'duration' => 15],
                ['title' => 'Animations',             'content' => '@keyframes, animation shorthand.', 'duration' => 22],
                ['title' => 'CSS Variables',          'content' => 'Custom properties, :root, var().', 'duration' => 15],
                ['title' => 'Pseudo-classes',         'content' => ':hover, :focus, :nth-child, :not.', 'duration' => 18],
                ['title' => 'CSS Specificity',        'content' => 'Cascade, specificity calculation, !important.', 'duration' => 16],
            ],
            'bootstrap'  => [
                ['title' => 'Bootstrap Grid System',  'content' => '12-column grid, breakpoints, containers.', 'duration' => 22],
                ['title' => 'Navbar',                 'content' => 'Responsive navbar, dropdowns, hamburger menu.', 'duration' => 18],
                ['title' => 'Cards & Components',     'content' => 'Cards, badges, alerts, list groups.', 'duration' => 20],
                ['title' => 'Modals & Popovers',      'content' => 'Modal dialogs, tooltips, popovers.', 'duration' => 15],
                ['title' => 'Forms & Validation',     'content' => 'Form controls, input groups, feedback states.', 'duration' => 20],
                ['title' => 'Utility Classes',        'content' => 'Spacing, display, flex, text, color utilities.', 'duration' => 18],
                ['title' => 'Buttons',                'content' => 'Variants, sizes, states, button groups.', 'duration' => 12],
                ['title' => 'Responsive Utilities',   'content' => 'd-none, d-md-block, order-* classes.', 'duration' => 14],
            ],
            'javascript' => [
                ['title' => 'Variables & Data Types', 'content' => 'let, const, var, string, number, boolean, null, undefined.', 'duration' => 20],
                ['title' => 'Operators',              'content' => 'Arithmetic, comparison, logical, ternary.', 'duration' => 15],
                ['title' => 'Functions',              'content' => 'Declarations, expressions, arrow functions, parameters.', 'duration' => 25],
                ['title' => 'Arrays',                 'content' => 'push, pop, map, filter, reduce, forEach, spread.', 'duration' => 28],
                ['title' => 'Objects',                'content' => 'Object literals, destructuring, shorthand, methods.', 'duration' => 22],
                ['title' => 'DOM Manipulation',       'content' => 'querySelector, innerHTML, classList, createElement.', 'duration' => 30],
                ['title' => 'Events',                 'content' => 'addEventListener, event object, delegation.', 'duration' => 24],
                ['title' => 'Conditionals & Loops',   'content' => 'if/else, switch, for, while, for...of.', 'duration' => 18],
                ['title' => 'ES6+ Features',          'content' => 'Template literals, destructuring, spread, rest.', 'duration' => 22],
                ['title' => 'Fetch API',              'content' => 'fetch(), .then(), .catch(), response.json().', 'duration' => 28],
                ['title' => 'Async/Await',            'content' => 'async functions, await, try/catch.', 'duration' => 25],
                ['title' => 'Modules',                'content' => 'import, export, default exports, named exports.', 'duration' => 18],
                ['title' => 'localStorage',           'content' => 'getItem, setItem, removeItem, JSON.stringify.', 'duration' => 15],
                ['title' => 'Error Handling',         'content' => 'try/catch/finally, Error objects, throwing.', 'duration' => 16],
                ['title' => 'Classes',                'content' => 'class syntax, constructor, inheritance, super.', 'duration' => 22],
            ],
        ];
        return $map[$lang] ?? [];
    }

    private function getHtmlQuestions(): array
    {
        return [
            ['q' => 'What does HTML stand for?',                            'options' => ['Hyper Text Markup Language','High Tech Modern Language','Hyper Transfer Markup Language','Home Tool Markup'],                 'ans' => 0, 'exp' => 'HTML stands for HyperText Markup Language.'],
            ['q' => 'Which tag creates a hyperlink?',                        'options' => ['<link>','<href>','<a>','<url>'],                                                                                               'ans' => 2, 'exp' => 'The <a> (anchor) tag with href attribute creates hyperlinks.'],
            ['q' => 'Which is the largest heading tag in HTML?',             'options' => ['<h6>','<h3>','<header>','<h1>'],                                                                                               'ans' => 3, 'exp' => '<h1> is the largest/most important heading.'],
            ['q' => 'What attribute provides alternate text for an image?',  'options' => ['title','src','alt','longdesc'],                                                                                                'ans' => 2, 'exp' => 'The alt attribute provides alternative text for images.'],
            ['q' => 'Which tag inserts a line break?',                       'options' => ['<break>','<lb>','<br>','<newline>'],                                                                                           'ans' => 2, 'exp' => '<br> is the self-closing line break tag.'],
        ];
    }

    private function getCssQuestions(): array
    {
        return [
            ['q' => 'CSS stands for?',                                      'options' => ['Creative Style Sheets','Cascading Style Sheets','Computer Style Sheets','Colorful Style Sheets'],                             'ans' => 1, 'exp' => 'CSS stands for Cascading Style Sheets.'],
            ['q' => 'Which property changes the text color?',                'options' => ['font-color','fgcolor','text-color','color'],                                                                                   'ans' => 3, 'exp' => 'The color property sets the text color.'],
            ['q' => 'How do you select elements with class "box"?',          'options' => ['#box','box','.box','*box'],                                                                                                    'ans' => 2, 'exp' => 'Class selectors use a dot prefix: .box'],
            ['q' => 'Which CSS value makes an element flexible?',            'options' => ['display:inline','display:block','display:flex','display:grid'],                                                                'ans' => 2, 'exp' => 'display:flex enables Flexbox layout.'],
            ['q' => 'Default value of the position property?',               'options' => ['relative','absolute','fixed','static'],                                                                                        'ans' => 3, 'exp' => 'Elements default to position:static.'],
        ];
    }

    private function getBootstrapQuestions(): array
    {
        return [
            ['q' => 'Bootstrap grid has how many columns?',                  'options' => ['10','16','12','8'],                                                                                                            'ans' => 2, 'exp' => 'Bootstrap uses a 12-column grid system.'],
            ['q' => 'Which class creates a full-width container?',           'options' => ['container-lg','container-fluid','container-full','container-max'],                                                             'ans' => 1, 'exp' => 'container-fluid spans the full viewport width.'],
            ['q' => 'Class for a danger-styled button?',                     'options' => ['btn-error','btn-red','btn-danger','btn-alert'],                                                                                'ans' => 2, 'exp' => 'Bootstrap uses btn-danger for red/error buttons.'],
            ['q' => 'How to hide an element on small screens?',              'options' => ['d-sm-none','hide-sm','d-none d-md-block','xs-hide'],                                                                           'ans' => 2, 'exp' => 'd-none d-md-block hides on sm and shows from md up.'],
            ['q' => 'Bootstrap navbar toggler class?',                       'options' => ['navbar-hamburger','navbar-collapse','navbar-toggler','nav-toggle'],                                                            'ans' => 2, 'exp' => 'navbar-toggler creates the hamburger button.'],
        ];
    }

    private function getJsQuestions(): array
    {
        return [
            ['q' => 'Which method adds to end of an array?',                 'options' => ['push()','add()','append()','insert()'],                                                                                        'ans' => 0, 'exp' => 'Array.push() adds one or more elements to the end.'],
            ['q' => '=== checks for?',                                       'options' => ['Value only','Type only','Value and type','Neither'],                                                                           'ans' => 2, 'exp' => 'Strict equality (===) checks both value and type.'],
            ['q' => 'What does DOM stand for?',                              'options' => ['Data Object Model','Dynamic Object Model','Document Object Model','Display Object Model'],                                     'ans' => 2, 'exp' => 'DOM = Document Object Model.'],
            ['q' => 'Which keyword declares a block-scoped variable?',       'options' => ['var','dim','let','def'],                                                                                                       'ans' => 2, 'exp' => 'let declares a block-scoped variable.'],
            ['q' => 'Arrow function syntax for x => x * 2 means?',          'options' => ['Multiply x by 2 and return','Create array of 2s','Loop x times','None of these'],                                             'ans' => 0, 'exp' => 'Arrow functions implicitly return when using expression syntax.'],
        ];
    }
}
