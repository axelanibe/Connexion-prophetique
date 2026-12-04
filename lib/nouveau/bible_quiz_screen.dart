import 'package:flutter/material.dart';

import '../i18n.dart';
import 'bible_quiz_generator.dart';
import 'palette.dart';

/// Écran de quiz biblique complet prêt à intégrer dans une application Flutter.
class BibleQuizScreen extends StatefulWidget {
  const BibleQuizScreen({super.key});

  @override
  State<BibleQuizScreen> createState() => _BibleQuizScreenState();
}

class _BibleQuizScreenState extends State<BibleQuizScreen> {
  // Palette CONNEXION PROPHÉTIQUE (bleu nuit & or).
  // _primaryMid reprend le bleu nuit : la palette CP n'a pas
  // de violet intermédiaire.
  static const Color _primaryDark = PaletteNouvelle.bleuNuit;
  static const Color _primaryMid = PaletteNouvelle.bleuNuit;
  static const Color _accentGold = PaletteNouvelle.or;

  late String _selectedTheme;
  late String _selectedDifficulty;
  int _questionCount = 10;

  late List<BibleQuizQuestion> _questions;
  int _currentIndex = 0;
  int _score = 0;
  int? _selectedOptionIndex;
  bool _isFinished = false;

  @override
  void initState() {
    super.initState();
    _selectedTheme = BibleQuizGenerator.themes.first;
    _selectedDifficulty = BibleQuizGenerator.difficulties.first;
    _startNewQuiz();
    // Changement de langue : la partie repart dans la nouvelle langue,
    // filtres remis sur « Tous » pour éviter un filtre d'une autre langue.
    langueNotifier.addListener(_onLanguageChanged);
  }

  void _onLanguageChanged() {
    if (!mounted) return;
    _selectedTheme = BibleQuizGenerator.themes.first;
    _selectedDifficulty = BibleQuizGenerator.difficulties.first;
    _startNewQuiz();
  }

  @override
  void dispose() {
    langueNotifier.removeListener(_onLanguageChanged);
    super.dispose();
  }

  void _startNewQuiz() {
    setState(() {
      _questions = BibleQuizGenerator.generateBatch(
        count: _questionCount,
        themeFilter: _selectedTheme,
        difficultyFilter: _selectedDifficulty,
      );
      _currentIndex = 0;
      _score = 0;
      _selectedOptionIndex = null;
      _isFinished = false;
    });
  }

  void _selectAnswer(int index) {
    if (_selectedOptionIndex != null) return;
    setState(() {
      _selectedOptionIndex = index;
      if (index == _questions[_currentIndex].correctIndex) {
        _score++;
      }
    });
  }

  void _nextQuestion() {
    if (_currentIndex + 1 < _questions.length) {
      setState(() {
        _currentIndex++;
        _selectedOptionIndex = null;
      });
    } else {
      setState(() {
        _isFinished = true;
      });
    }
  }

  void _openFilterSheet() {
    showModalBottomSheet(
      context: context,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (context) {
        return StatefulBuilder(
          builder: (context, setModalState) {
            return Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    tr('Paramètres du Quiz'),
                    style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 16),
                  Text(tr('Thème biblique'),
                      style: const TextStyle(fontWeight: FontWeight.w600)),
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: BibleQuizGenerator.themes.map((theme) {
                      final selected = _selectedTheme == theme;
                      return ChoiceChip(
                        label: Text(theme),
                        selected: selected,
                        selectedColor: _primaryMid,
                        labelStyle: TextStyle(
                          color: selected ? Colors.white : Colors.black87,
                        ),
                        onSelected: (_) {
                          setModalState(() => _selectedTheme = theme);
                        },
                      );
                    }).toList(),
                  ),
                  const SizedBox(height: 16),
                  Text(tr('Difficulté'),
                      style: const TextStyle(fontWeight: FontWeight.w600)),
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 8,
                    children: BibleQuizGenerator.difficulties.map((diff) {
                      final selected = _selectedDifficulty == diff;
                      return ChoiceChip(
                        label: Text(diff),
                        selected: selected,
                        selectedColor: _primaryMid,
                        labelStyle: TextStyle(
                          color: selected ? Colors.white : Colors.black87,
                        ),
                        onSelected: (_) {
                          setModalState(() => _selectedDifficulty = diff);
                        },
                      );
                    }).toList(),
                  ),
                  const SizedBox(height: 16),
                  Text(tr('Nombre de questions'),
                      style: const TextStyle(fontWeight: FontWeight.w600)),
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 8,
                    children: [10, 20, 50].map((cnt) {
                      final selected = _questionCount == cnt;
                      return ChoiceChip(
                        label: Text('$cnt questions'),
                        selected: selected,
                        selectedColor: _primaryMid,
                        labelStyle: TextStyle(
                          color: selected ? Colors.white : Colors.black87,
                        ),
                        onSelected: (_) {
                          setModalState(() => _questionCount = cnt);
                        },
                      );
                    }).toList(),
                  ),
                  const SizedBox(height: 24),
                  SizedBox(
                    width: double.infinity,
                    child: ElevatedButton(
                      style: ElevatedButton.styleFrom(
                        backgroundColor: _primaryDark,
                        foregroundColor: Colors.white,
                        padding: const EdgeInsets.symmetric(vertical: 14),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(12),
                        ),
                      ),
                      onPressed: () {
                        Navigator.pop(context);
                        _startNewQuiz();
                      },
                      child: Text(tr('Lancer une nouvelle partie')),
                    ),
                  ),
                ],
              ),
            );
          },
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      appBar: AppBar(
        backgroundColor: _primaryDark,
        foregroundColor: Colors.white,
        title: Text(tr('Quiz Biblique')),
        actions: [
          IconButton(
            icon: const Icon(Icons.tune),
            tooltip: tr('Filtres'),
            onPressed: _openFilterSheet,
          ),
        ],
      ),
      body: _questions.isEmpty
          ? Center(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(tr('Aucune question disponible pour ce filtre.')),
                  const SizedBox(height: 12),
                  ElevatedButton(
                    onPressed: () {
                      _selectedTheme = BibleQuizGenerator.themes.first;
                      _selectedDifficulty =
                          BibleQuizGenerator.difficulties.first;
                      _startNewQuiz();
                    },
                    child: Text(tr('Réinitialiser les filtres')),
                  ),
                ],
              ),
            )
          : _isFinished
              ? _buildResultView()
              : _buildQuestionView(),
    );
  }

  Widget _buildQuestionView() {
    final current = _questions[_currentIndex];
    final hasAnswered = _selectedOptionIndex != null;
    final progress = (_currentIndex + 1) / _questions.length;

    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Barre de progression et score
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  'Question ${_currentIndex + 1}/${_questions.length}',
                  style: const TextStyle(
                    fontWeight: FontWeight.bold,
                    color: _primaryDark,
                  ),
                ),
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
                  decoration: BoxDecoration(
                    color: _accentGold.withValues(alpha: 0.2),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    '${tr('Score :')} $_score',
                    style: const TextStyle(
                      fontWeight: FontWeight.bold,
                      color: _primaryDark,
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 8),
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: LinearProgressIndicator(
                value: progress,
                minHeight: 8,
                backgroundColor: Colors.grey.shade300,
                valueColor: const AlwaysStoppedAnimation<Color>(_accentGold),
              ),
            ),
            const SizedBox(height: 16),

            // Carte de la question
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: _primaryDark,
                borderRadius: BorderRadius.circular(16),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      _buildTag(current.theme),
                      const SizedBox(width: 8),
                      _buildTag(current.difficulty),
                      const Spacer(),
                      Text(
                        current.id,
                        style: const TextStyle(
                          color: Colors.white54,
                          fontSize: 11,
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Text(
                    current.question,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 18,
                      fontWeight: FontWeight.w600,
                      height: 1.35,
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 16),

            // Liste des 4 options
            Expanded(
              child: ListView.separated(
                itemCount: current.options.length,
                separatorBuilder: (_, __) => const SizedBox(height: 10),
                itemBuilder: (context, index) {
                  final isSelected = _selectedOptionIndex == index;
                  final isCorrect = index == current.correctIndex;

                  Color bgColor = Colors.white;
                  Color borderColor = Colors.grey.shade300;
                  IconData? trailingIcon;
                  Color iconColor = Colors.transparent;

                  if (hasAnswered) {
                    if (isCorrect) {
                      bgColor = Colors.green.shade50;
                      borderColor = Colors.green.shade600;
                      trailingIcon = Icons.check_circle;
                      iconColor = Colors.green.shade600;
                    } else if (isSelected) {
                      bgColor = Colors.red.shade50;
                      borderColor = Colors.red.shade600;
                      trailingIcon = Icons.cancel;
                      iconColor = Colors.red.shade600;
                    }
                  }

                  return InkWell(
                    onTap: () => _selectAnswer(index),
                    borderRadius: BorderRadius.circular(12),
                    child: Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: bgColor,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: borderColor, width: 1.5),
                      ),
                      child: Row(
                        children: [
                          CircleAvatar(
                            radius: 14,
                            backgroundColor: _primaryMid.withValues(alpha: 0.1),
                            child: Text(
                              String.fromCharCode(65 + index),
                              style: const TextStyle(
                                color: _primaryDark,
                                fontWeight: FontWeight.bold,
                                fontSize: 13,
                              ),
                            ),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Text(
                              current.options[index],
                              style: const TextStyle(
                                fontSize: 15,
                                fontWeight: FontWeight.w500,
                              ),
                            ),
                          ),
                          if (trailingIcon != null)
                            Icon(trailingIcon, color: iconColor),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ),

            // Explication + bouton Suivant après réponse
            if (hasAnswered) ...[
              Container(
                padding: const EdgeInsets.all(14),
                margin: const EdgeInsets.only(bottom: 12),
                decoration: BoxDecoration(
                  color: Colors.amber.shade50,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: _accentGold),
                ),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Icon(Icons.menu_book, color: _primaryDark, size: 20),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Text(
                        current.explanation,
                        style: const TextStyle(
                          fontSize: 13.5,
                          color: Colors.black87,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              ElevatedButton(
                style: ElevatedButton.styleFrom(
                  backgroundColor: _primaryDark,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 15),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(12),
                  ),
                ),
                onPressed: _nextQuestion,
                child: Text(
                  _currentIndex + 1 < _questions.length
                      ? tr('Question suivante')
                      : tr('Voir les résultats'),
                  style: const TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  Widget _buildTag(String text) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.15),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Text(
        text,
        style: const TextStyle(
          color: _accentGold,
          fontSize: 12,
          fontWeight: FontWeight.w600,
        ),
      ),
    );
  }

  Widget _buildResultView() {
    final percentage = ((_score / _questions.length) * 100).round();

    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.emoji_events, size: 72, color: _accentGold),
            const SizedBox(height: 16),
            Text(
              tr('Partie terminée !'),
              style: const TextStyle(
                fontSize: 24,
                fontWeight: FontWeight.bold,
                color: _primaryDark,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              '${tr('Votre score :')} $_score / ${_questions.length} ($percentage${isEn ? '%' : ' %'})',
              style: const TextStyle(fontSize: 18),
            ),
            const SizedBox(height: 28),
            SizedBox(
              width: double.infinity,
              child: ElevatedButton.icon(
                style: ElevatedButton.styleFrom(
                  backgroundColor: _primaryDark,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 15),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(12),
                  ),
                ),
                onPressed: _startNewQuiz,
                icon: const Icon(Icons.refresh),
                label: Text(tr('Rejouer avec de nouvelles questions')),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
