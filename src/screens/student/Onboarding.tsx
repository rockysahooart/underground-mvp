// Flow 01 student path: S01 Interests, S02 Level and Format.
import { useState } from 'react';
import { GlassText, Screen, Sheet } from '../../layout/layout';
import { Button, Chip, ListRow, Radio, Segmented, StepIndicator, TextField } from '../../components/ui';
import { Icon } from '../../components/Icon';
import { useMe } from '../../app/hooks';
import { navigate } from '../../router/hashRouter';
import * as sel from '../../data/selectors';
import { GENRES, INSTRUMENTS } from '../../data/seed';
import { Photo, type PhotoKey } from '../../components/Photo';

/** Instruments with a matching photo are shown as photo tiles; the rest stay as chips (no stand-in photos). */
const INSTRUMENT_PHOTO: Record<string, PhotoKey> = { Guitar: 'guitar-hands', Piano: 'piano', Voice: 'voice', Ukulele: 'ukulele', Drums: 'drums', 'Music theory': 'theory' };
const PICTURED = Object.keys(INSTRUMENT_PHOTO);
import { saveInterests, saveLevelFormat } from '../../services';
import type { Format, StudentLevel } from '../../data/schema';

export function S01Interests() {
  const { db, me } = useMe();
  const sp = sel.studentProfile(db, me.id);
  const [instruments, setInstruments] = useState<string[]>(sp?.instruments ?? []);
  const [genres, setGenres] = useState<string[]>(sp?.genres ?? []);
  const [error, setError] = useState(false);
  const toggle = (list: string[], set: (v: string[]) => void, v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const pick = (i: string) => {
    toggle(instruments, setInstruments, i);
    setError(false);
  };
  const next = () => {
    if (!instruments.length) {
      setError(true);
      return;
    }
    saveInterests(me.id, instruments, genres);
    navigate('/s/onboarding/level');
  };
  return (
    <Screen title="What do you want to play?" back trailing={<GlassText onClick={() => navigate('/s/onboarding/level')}>Skip</GlassText>} bottom={<Button onClick={next}>Next: Your level</Button>}>
      <div className="stack">
        <StepIndicator total={2} current={1} label="What you want to play" />
        <h1 className="t-l">What do you want to play?</h1>
        <div className="stack-12">
          <div className="tile-grid" role="group" aria-label="Instruments" aria-describedby={error ? 'instr-err' : undefined}>
            {PICTURED.map((i) => {
              const on = instruments.includes(i);
              return (
                <button key={i} type="button" className="tile tile--photo" aria-pressed={on} onClick={() => pick(i)}>
                  <Photo name={INSTRUMENT_PHOTO[i]} eager sizes="(max-width: 430px) 50vw, 215px" />
                  <span className="t-m semibold">{i}</span>
                  <span className="tile__check" aria-hidden="true">
                    {on && <Icon name="checkmark" size={14} />}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="chips" role="group" aria-label="More instruments">
            {INSTRUMENTS.filter((i) => !PICTURED.includes(i)).map((i) => (
              <Chip key={i} label={i} selected={instruments.includes(i)} onToggle={() => pick(i)} />
            ))}
          </div>
          {error && (
            <p id="instr-err" className="field__error" role="alert">
              <Icon name="exclamationmark.circle.fill" size={16} />
              Choose at least one instrument
            </p>
          )}
        </div>
        {instruments.length > 0 && (
          <div className="stack-6 reveal">
            <h2 className="section-label">Styles (optional)</h2>
            <div className="chips" role="group" aria-label="Genres, optional">
              {GENRES.map((g) => (
                <Chip key={g} label={g} selected={genres.includes(g)} onToggle={() => toggle(genres, setGenres, g)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Screen>
  );
}

const LEVELS: { value: StudentLevel; title: string; sub: string }[] = [
  { value: 'never', title: 'Never played', sub: '' },
  { value: 'basics', title: 'Know a few basics', sub: 'A few chords or songs' },
  { value: 'comfortable', title: 'Comfortable', sub: 'I play regularly' },
  { value: 'advanced', title: 'Advanced', sub: 'Technique or performance' },
];

export function S02LevelFormat() {
  const { db, me } = useMe();
  const sp = sel.studentProfile(db, me.id);
  const [level, setLevel] = useState<StudentLevel>(sp?.level ?? 'never');
  const [format, setFormat] = useState<Format>(sp?.format ?? 'either');
  const [area, setArea] = useState<string | undefined>(sp?.approxArea ?? 'Austin, TX');
  const [editArea, setEditArea] = useState(false);
  const [draftArea, setDraftArea] = useState(area ?? '');
  const finish = () => {
    saveLevelFormat(me.id, level, format, area);
    navigate('/s/home', { replace: true });
  };
  return (
    <Screen title="Where are you starting?" back trailing={<GlassText onClick={finish}>Skip</GlassText>} bottom={<Button onClick={finish}>Show me teachers</Button>}>
      <div className="stack">
        <StepIndicator total={2} current={2} label="Level and format" />
        <h1 className="t-l">Where are you starting?</h1>
        <div className="group" role="radiogroup" aria-label="Your level">
          {LEVELS.map((l) => (
            <button key={l.value} type="button" role="radio" aria-checked={level === l.value} className="row" onClick={() => setLevel(l.value)}>
              <span className="row__text">
                <span className="row__title">{l.title}</span>
                {l.sub && <span className="row__subtitle">{l.sub}</span>}
              </span>
              <Radio on={level === l.value} />
            </button>
          ))}
        </div>
        <div className="stack-12">
          <h2 className="t-m semibold">Lessons</h2>
          <Segmented
            label="Lessons"
            value={format}
            onChange={setFormat}
            options={[
              { value: 'online', label: 'Online' },
              { value: 'in_person', label: 'In person' },
              { value: 'either', label: 'Either' },
            ]}
          />
          {format !== 'online' && (
            <div className="reveal">
              <div className="group">
                <ListRow
                  title={area ? `Near ${area}` : 'No location set'}
                  value="Change"
                  chevron
                  onClick={() => {
                    setDraftArea(area ?? '');
                    setEditArea(true);
                  }}
                />
              </div>
              <p className="helper">Used only to sort in-person teachers. Never shared.</p>
            </div>
          )}
        </div>
      </div>
      <Sheet
        open={editArea}
        title="Approximate location"
        onCancel={() => setEditArea(false)}
        action={{
          label: 'Save',
          onClick: () => {
            setArea(draftArea.trim() || undefined);
            setEditArea(false);
          },
        }}
      >
        <TextField label="City or neighborhood" value={draftArea} onChange={setDraftArea} autoComplete="address-level2" enterKeyHint="done" helper="Optional." />
      </Sheet>
    </Screen>
  );
}
