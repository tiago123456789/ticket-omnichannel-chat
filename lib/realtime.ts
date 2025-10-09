import { createClient, RealtimeChannel } from "@supabase/supabase-js";

const _supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!, 
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

let channel: RealtimeChannel;

export const listenDBChanges = (callback: (payload: any) => void) => {
    channel = _supabase
      .channel('schema-db-changes')
      .on(
          'postgres_changes',
          {
          event: '*',
          schema: 'public',
          },
          callback
      )
      .subscribe()

}

export const stopListening = () => {
    if (channel) {
        channel.unsubscribe()
    }
}
    