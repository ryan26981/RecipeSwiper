import { useEffect, useMemo, useRef, useState } from 'react';
import { formatCardStat } from '../lib/recipeFilters';

const SWIPE_THRESHOLD_X = 110;
const SWIPE_THRESHOLD_Y = 95;
const TAP_TOLERANCE = 10;

const actionButtons = [
  { id: 'hide', label: 'Nope', className: 'bg-white text-slate-700 hover:bg-slate-50' },
  { id: 'details', label: 'Details', className: 'bg-slate-900 text-white hover:bg-slate-800' },
  { id: 'save', label: 'Save', className: 'bg-[#FF6B5A] text-white hover:bg-[#ff5b47]' },
];

function RecipeCard({ recipe, selectedFields, onSave, onHide, onOpenDetails }) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isResolving, setIsResolving] = useState(false);
  const cardRef = useRef(null);
  const gestureRef = useRef(null);

  useEffect(() => {
    setPhotoIndex(0);
    setDragOffset({ x: 0, y: 0 });
    setIsDragging(false);
    setIsResolving(false);
    gestureRef.current = null;
  }, [recipe.id]);

  const visibleStats = useMemo(
    () =>
      selectedFields
        .map((fieldId) => ({
          id: fieldId,
          value: formatCardStat(recipe, fieldId),
        }))
        .filter((field) => field.value),
    [recipe, selectedFields],
  );

  const nextPhoto = () => {
    setPhotoIndex((currentIndex) => (currentIndex + 1) % recipe.images.length);
  };

  const previousPhoto = () => {
    setPhotoIndex((currentIndex) => (currentIndex - 1 + recipe.images.length) % recipe.images.length);
  };

  const triggerAction = (actionType) => {
    if (isResolving) {
      return;
    }

    if (actionType === 'details') {
      onOpenDetails(recipe);
      return;
    }

    setIsResolving(true);

    const exitOffsets = {
      hide: { x: -420, y: 0 },
      save: { x: 420, y: 0 },
    };

    setDragOffset(exitOffsets[actionType]);

    window.setTimeout(() => {
      if (actionType === 'hide') {
        onHide(recipe.id);
      }

      if (actionType === 'save') {
        onSave(recipe.id);
      }
    }, 220);
  };

  const handlePointerDown = (event) => {
    if (isResolving) {
      return;
    }

    gestureRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
    };

    cardRef.current?.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const gesture = gestureRef.current;

    if (!gesture || gesture.pointerId !== event.pointerId || isResolving) {
      return;
    }

    setIsDragging(true);
    setDragOffset({
      x: event.clientX - gesture.startX,
      y: event.clientY - gesture.startY,
    });
  };

  const handlePointerEnd = (event) => {
    const gesture = gestureRef.current;

    if (!gesture || gesture.pointerId !== event.pointerId) {
      return;
    }

    const deltaX = event.clientX - gesture.startX;
    const deltaY = event.clientY - gesture.startY;
    const moved = Math.hypot(deltaX, deltaY);

    gestureRef.current = null;
    setIsDragging(false);

    // Tiny movement means the user tapped the card, so we treat the left and right halves as photo controls.
    if (moved < TAP_TOLERANCE) {
      const bounds = cardRef.current?.getBoundingClientRect();

      if (bounds && recipe.images.length > 1) {
        const tappedLeftSide = event.clientX - bounds.left < bounds.width / 2;

        if (tappedLeftSide) {
          previousPhoto();
        } else {
          nextPhoto();
        }
      }

      setDragOffset({ x: 0, y: 0 });
      return;
    }

    if (deltaY < -SWIPE_THRESHOLD_Y && Math.abs(deltaY) > Math.abs(deltaX)) {
      setDragOffset({ x: 0, y: 0 });
      onOpenDetails(recipe);
      return;
    }

    if (deltaX > SWIPE_THRESHOLD_X) {
      triggerAction('save');
      return;
    }

    if (deltaX < -SWIPE_THRESHOLD_X) {
      triggerAction('hide');
      return;
    }

    setDragOffset({ x: 0, y: 0 });
  };

  const rotation = dragOffset.x / 28;
  const saveOverlayOpacity = Math.min(Math.max(dragOffset.x / 130, 0), 1);
  const hideOverlayOpacity = Math.min(Math.max(-dragOffset.x / 130, 0), 1);
  const detailsOverlayOpacity = Math.min(Math.max(-dragOffset.y / 130, 0), 1);

  return (
    <div className="relative z-10 flex w-full flex-col gap-4">
      <div
        ref={cardRef}
        className="relative h-[74vh] min-h-[560px] overflow-hidden rounded-[34px] bg-slate-900 shadow-premium touch-none select-none sm:h-[76vh]"
        style={{
          transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${rotation}deg)`,
          transition: isDragging ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        <img
          src={recipe.images[photoIndex]}
          alt={recipe.name}
          className="absolute inset-0 h-full w-full object-cover"
          draggable="false"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

        {recipe.images.length > 1 ? (
          <div className="absolute inset-x-4 top-4 flex gap-2">
            {recipe.images.map((image, index) => (
              <span
                key={image}
                className={`h-1.5 flex-1 rounded-full ${
                  index === photoIndex ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        ) : null}

        <div
          className="absolute left-4 top-10 rounded-2xl border border-emerald-400/70 bg-emerald-500/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-100 transition"
          style={{ opacity: saveOverlayOpacity }}
        >
          Save
        </div>
        <div
          className="absolute right-4 top-10 rounded-2xl border border-rose-400/70 bg-rose-500/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-rose-100 transition"
          style={{ opacity: hideOverlayOpacity }}
        >
          Nope
        </div>
        <div
          className="absolute left-1/2 top-20 -translate-x-1/2 rounded-2xl border border-white/40 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-white transition"
          style={{ opacity: detailsOverlayOpacity }}
        >
          Details
        </div>

        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <div className="rounded-[28px] bg-black/25 p-4 backdrop-blur-md">
            <p className="text-3xl font-semibold tracking-tight">{recipe.name}</p>
            <p className="mt-1 text-base text-white/80">{recipe.timeMinutes} min to cook</p>

            {visibleStats.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {visibleStats.map((field) => (
                  <span
                    key={field.id}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium text-white/90"
                  >
                    {field.value}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {actionButtons.map((button) => (
          <button
            key={button.id}
            type="button"
            onClick={() => triggerAction(button.id)}
            className={`rounded-full px-4 py-4 text-sm font-semibold shadow-sm transition ${button.className}`}
          >
            {button.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default RecipeCard;
